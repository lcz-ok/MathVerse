import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { Badge } from "../components/ui";

interface AiConfigForm {
  enabled: boolean;
  apiUrl: string;
  model: string;
  apiKey: string;
  systemPrompt: string;
}

/**
 * 管理员专用：配置 AI 悬浮球所用的模型接口。
 * - API Key 不会回显，只显示「已设置 / 未设置」；
 * - 不改动 Key 时留空即可保留原 Key；
 * - 保存通过 /api/ai-config（管理员鉴权），真实 Key 只存在服务端。
 */
export function AiSettings() {
  const { user } = useApp();
  const [form, setForm] = useState<AiConfigForm>({
    enabled: false,
    apiUrl: "",
    model: "",
    apiKey: "",
    systemPrompt: "",
  });
  const [hasKey, setHasKey] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/ai-config")
      .then((r) => r.json())
      .then((body) => {
        const cfg = body?.data?.config;
        if (cfg) {
          setForm({
            enabled: cfg.enabled,
            apiUrl: cfg.apiUrl ?? "",
            model: cfg.model ?? "",
            apiKey: "",
            systemPrompt: cfg.systemPrompt ?? "",
          });
          setHasKey(Boolean(cfg.hasApiKey));
        }
      })
      .catch(() => setError("无法读取当前配置"))
      .finally(() => setLoading(false));
  }, []);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  };

  const save = async () => {
    if (!user) return;
    setSaving(true);
    setError("");
    try {
      // 取登录凭据（与现有云同步同一套）
      const rawCreds = localStorage.getItem("lv.cloudAuth");
      const creds = rawCreds ? JSON.parse(rawCreds) : null;
      const resp = await fetch("/api/ai-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: creds?.email ?? user.email,
          auth: creds?.auth,
          config: {
            enabled: form.enabled,
            apiUrl: form.apiUrl,
            model: form.model,
            apiKey: form.apiKey,
            systemPrompt: form.systemPrompt,
          },
        }),
      });
      const body = await resp.json();
      if (!resp.ok || !body?.ok) {
        setError(body?.error ?? "保存失败");
      } else {
        setHasKey(Boolean(body.data?.config?.hasApiKey));
        setForm((f) => ({ ...f, apiKey: "" }));
        flash("已保存");
      }
    } catch {
      setError("网络不可用");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-10 text-center text-slate-400">加载中…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">AI 配置</h1>
          <p className="mt-1 text-slate-400">配置全站 AI 悬浮球使用的模型接口，所有用户共用</p>
        </div>
        <Badge color="amber">👑 管理员</Badge>
      </div>

      <div className="card space-y-5 p-6">
        {/* 启用开关 */}
        <label className="flex cursor-pointer items-center justify-between">
          <div>
            <div className="font-bold">启用 AI 悬浮球</div>
            <div className="text-sm text-slate-400">关闭后，所有用户页面将不显示 AI 悬浮球</div>
          </div>
          <input
            type="checkbox"
            checked={form.enabled}
            onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
            className="h-5 w-10 accent-indigo-500"
          />
        </label>

        {/* 接口地址 */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-300">接口地址（OpenAI 兼容）</label>
          <input
            className="input"
            placeholder="https://api.openai.com/v1/chat/completions"
            value={form.apiUrl}
            onChange={(e) => setForm({ ...form, apiUrl: e.target.value })}
          />
          <p className="mt-1 text-xs text-slate-500">例如 OpenAI / DeepSeek / 通义 / 智谱等兼容接口</p>
        </div>

        {/* 模型名 */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-300">模型名</label>
          <input
            className="input"
            placeholder="gpt-4o-mini / deepseek-chat / qwen-plus"
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
          />
        </div>

        {/* API Key */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-300">API Key</label>
          <input
            className="input"
            type="password"
            placeholder={hasKey ? "已设置，留空则不修改" : "sk-..."}
            value={form.apiKey}
            onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
          />
          <p className="mt-1 text-xs text-slate-500">
            {hasKey ? "✓ 已设置 Key" : "尚未设置 Key"}
            {" · "}Key 只保存在服务端，不会回显给任何用户
          </p>
        </div>

        {/* 人设 */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-300">AI 人设 / 系统提示词</label>
          <textarea
            className="input min-h-[80px]"
            placeholder="你是这个学习平台的智能助手…"
            value={form.systemPrompt}
            onChange={(e) => setForm({ ...form, systemPrompt: e.target.value })}
          />
        </div>

        {error && <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">⚠ {error}</div>}

        <button onClick={save} disabled={saving} className="btn-primary w-full py-3">
          {saving ? "保存中…" : "保存配置"}
        </button>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-emerald-400/30 bg-emerald-500/20 px-5 py-3 text-sm font-semibold text-emerald-100 shadow-glow backdrop-blur">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
