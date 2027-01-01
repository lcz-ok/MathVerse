// POST /api/send-code  body: { email, site }
// 给新注册邮箱发送 6 位数字验证码。验证码存在 KV 里，10 分钟有效，
// 同一邮箱 60 秒内只能发一次（防刷）。
//
// 发件邮箱固定为管理员的 163 邮箱：Lczdyx2026@163.com。
// 认证优先使用管理员在「AI 配置 / 邮箱」里填的 SMTP 授权码；
// 授权码为空时回退使用邮箱登录密码 Abg13579（163 默认不允许密码登录 SMTP，
// 但保留这个回退，以便用户之后改成允许密码时直接能用）。
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { cors, handleOptions, jsonError, jsonOk, readBucket, writeBucket } from "../lib-server/shared";
import { sendMail } from "../lib-server/mailer";
import { MAIL_SENDER, MAIL_SMTP_HOST, MAIL_SMTP_PORT, MAIL_SMTP_AUTH_CODE, type AiConfig } from "../lib-server/ai";

interface CodeEntry {
  code: string;
  expiresAt: number;
  lastSentAt: number;
}

const CODE_TTL_MS = 10 * 60 * 1000;
const RESEND_INTERVAL_MS = 60 * 1000;

function genCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function smtpPass(aiCfg: AiConfig): string {
  // 1) 管理员在 AI 配置里若填了「邮箱授权码」字段（apiKey 复用作授权码），优先用它
  if (aiCfg?.apiKey && aiCfg.apiKey.includes(":")) {
    // 约定格式："smtp:授权码"，便于和真实 OpenAI Key 区分
    return aiCfg.apiKey.split(":")[1] || "";
  }
  // 2) 硬编码的 163 授权码（如果以后填好了）
  if (MAIL_SMTP_AUTH_CODE) return MAIL_SMTP_AUTH_CODE;
  // 3) 回退用邮箱登录密码（163 通常会被拒，但保留兜底）
  return "Abg13579";
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  cors(res);
  if (handleOptions(req, res)) return;
  if (req.method !== "POST") return jsonError(res, 405, "method not allowed");

  const body = (req.body ?? {}) as { email?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonError(res, 400, "邮箱格式不正确");
  }

  const key = `reg-code:${email}`;
  const existing = await readBucket<CodeEntry | null>(key, null);
  const now = Date.now();
  if (existing && now - existing.lastSentAt < RESEND_INTERVAL_MS) {
    const wait = Math.ceil((RESEND_INTERVAL_MS - (now - existing.lastSentAt)) / 1000);
    return jsonError(res, 429, `请 ${wait} 秒后再试，验证码已发送过`);
  }

  const code = genCode();
  const entry: CodeEntry = { code, expiresAt: now + CODE_TTL_MS, lastSentAt: now };
  await writeBucket(key, entry);

  const aiCfg = (await readBucket<AiConfig>("ai-config", { enabled: false, apiUrl: "", model: "", apiKey: "", systemPrompt: "" })) as AiConfig;

  try {
    await sendMail({
      host: MAIL_SMTP_HOST,
      port: MAIL_SMTP_PORT,
      user: MAIL_SENDER,
      pass: smtpPass(aiCfg),
      to: email,
      subject: "【学习平台】注册验证码",
      text: `您正在注册学习平台账号，验证码是：${code}\n\n10 分钟内有效。如果不是您本人操作，请忽略此邮件。`,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "未知错误";
    return jsonError(res, 502, `邮件发送失败：${msg}`);
  }

  return jsonOk(res, { sent: true });
}
