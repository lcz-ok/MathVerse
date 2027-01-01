// GET  /api/ai-config            -> 返回当前 AI 配置（API Key 永远不返回，只返回是否已设置）
// POST /api/ai-config (admin)    -> 保存 AI 配置（要求管理员凭据）
//
// 配置全局共用（语言站与数学站同一个 AI 助手），存在云端 KV 的 "ai-config" 桶里。
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { cors, handleOptions, jsonError, jsonOk, readBucket, writeBucket } from "../lib-server/shared";
import { ensureBuiltins, normalizeSite, siteKvPrefix, verifyUser, verifyWithPassword, type User } from "../lib-server/auth";
import { DEFAULT_AI_CONFIG, type AiConfig } from "../lib-server/ai";

function firstString(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return "";
}

function readCredentials(req: VercelRequest, body: Record<string, unknown>): { email: string; password?: string; auth?: string } | null {
  const email = (firstString(body.email) || firstString(req.query.email)).trim().toLowerCase();
  const password = firstString(body.password) || firstString(req.query.password);
  const auth = firstString(body.auth) || firstString(req.query.auth);
  if (!email || (!password && !auth)) return null;
  return { email, password: password || undefined, auth: auth || undefined };
}

// 管理员在两个站的任意一个站登录都可配置 AI；任何一个站验证通过即可。
async function isAdminCredential(email: string, password: string | undefined, auth: string | undefined): Promise<boolean> {
  const { kv } = await import("@vercel/kv");
  for (const site of ["language", "math"] as const) {
    try {
      const raw = await kv.get<string>(`${siteKvPrefix(site)}users`);
      if (!raw) continue;
      const users = JSON.parse(raw as unknown as string) as User[];
      if (!Array.isArray(users)) continue;
      const { users: built } = ensureBuiltins(users);
      const me = password ? verifyWithPassword(built, email, password) : verifyUser(built, email, auth ?? "");
      if (me?.isAdmin) return true;
    } catch {
      // 这个站读不到就试下一个
    }
  }
  return false;
}

function maskConfig(cfg: AiConfig) {
  return {
    enabled: cfg.enabled,
    apiUrl: cfg.apiUrl,
    model: cfg.model,
    systemPrompt: cfg.systemPrompt,
    hasApiKey: Boolean(cfg.apiKey),
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  cors(res);
  if (handleOptions(req, res)) return;

  const current = (await readBucket<AiConfig>("ai-config", { ...DEFAULT_AI_CONFIG })) as AiConfig;

  if (req.method === "GET") {
    return jsonOk(res, { config: maskConfig(current) });
  }

  if (req.method === "POST") {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const cred = readCredentials(req, body);
    if (!cred) return jsonError(res, 401, "需要登录管理员账号");
    const ok = await isAdminCredential(cred.email, cred.password, cred.auth);
    if (!ok) return jsonError(res, 403, "仅管理员可修改 AI 配置");

    const incoming = (body.config ?? {}) as Partial<AiConfig>;
    const next: AiConfig = {
      enabled: incoming.enabled === true,
      apiUrl: typeof incoming.apiUrl === "string" ? incoming.apiUrl.trim() : "",
      model: typeof incoming.model === "string" ? incoming.model.trim() : "",
      // 前端不会回传明文 Key；若传了新 Key 则更新，否则保留旧 Key
      apiKey: typeof incoming.apiKey === "string" && incoming.apiKey.trim() ? incoming.apiKey.trim() : current.apiKey,
      systemPrompt:
        typeof incoming.systemPrompt === "string" && incoming.systemPrompt.trim()
          ? incoming.systemPrompt.trim()
          : DEFAULT_AI_CONFIG.systemPrompt,
    };
    await writeBucket("ai-config", next);
    return jsonOk(res, { saved: true, config: maskConfig(next) });
  }

  return jsonError(res, 405, "method not allowed");
}
