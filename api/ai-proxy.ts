// POST /api/ai-proxy  body: { messages: [{role, content}], site? }
// 用管理员在「AI 配置」里设置的 apiUrl / model / apiKey 转发到 OpenAI 兼容接口，
// 前端永远不接触真实 API Key。AI 未配置或未启用时返回 503。
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { cors, handleOptions, jsonError, jsonOk, readBucket } from "../lib-server/shared";
import { DEFAULT_AI_CONFIG, type AiConfig } from "../lib-server/ai";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  cors(res);
  if (handleOptions(req, res)) return;
  if (req.method !== "POST") return jsonError(res, 405, "method not allowed");

  const cfg = (await readBucket<AiConfig>("ai-config", { ...DEFAULT_AI_CONFIG })) as AiConfig;
  if (!cfg.enabled || !cfg.apiUrl || !cfg.model || !cfg.apiKey) {
    return jsonError(res, 503, "AI 助手尚未配置，请联系管理员");
  }

  const body = (req.body ?? {}) as { messages?: unknown };
  const input = Array.isArray(body.messages) ? (body.messages as ChatMessage[]) : [];
  const messages: ChatMessage[] = [
    { role: "system", content: cfg.systemPrompt || DEFAULT_AI_CONFIG.systemPrompt },
    ...input.filter((m) => m && typeof m.content === "string").slice(-20),
  ];

  try {
    const upstream = await fetch(cfg.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({ model: cfg.model, messages, temperature: 0.7 }),
    });
    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      return jsonError(res, 502, `AI 接口返回错误 ${upstream.status}：${text.slice(0, 200)}`);
    }
    const data = (await upstream.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = data?.choices?.[0]?.message?.content ?? "";
    if (!reply) return jsonError(res, 502, "AI 接口没有返回内容");
    return jsonOk(res, { reply });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "未知错误";
    return jsonError(res, 502, `AI 接口调用失败：${msg}`);
  }
}
