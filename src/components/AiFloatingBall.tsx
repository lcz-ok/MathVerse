import { useEffect, useRef, useState, useCallback } from "react";
import { ACTIVE_SITE } from "../lib/site";

// 悬浮球尺寸
const BALL_SIZE = 56;
// 距边缘的吸附距离
const EDGE_GAP = 12;
// 视为「点击」而非「拖动」的最大位移
const CLICK_THRESHOLD = 6;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface AiInfo {
  enabled: boolean;
}

/**
 * AI 悬浮球：
 * - 可任意拖动（鼠标 / 触摸）
 * - 松手后自动吸附到离它更近的左 / 右边缘
 * - 点击打开简易问答面板
 * - 配置未启用时不渲染
 */
export function AiFloatingBall() {
  const [info, setInfo] = useState<AiInfo | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastY: number;
  } | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  // 拉取 AI 是否启用
  useEffect(() => {
    let cancelled = false;
    fetch("/api/ai-config")
      .then((r) => r.json())
      .then((body) => {
        if (cancelled) return;
        const cfg = body?.data?.config;
        if (cfg && typeof cfg.enabled === "boolean") setInfo({ enabled: cfg.enabled });
        else setInfo({ enabled: false });
      })
      .catch(() => setInfo({ enabled: false }));
    return () => {
      cancelled = true;
    };
  }, []);

  // 初次渲染：放到右边距默认位置
  useEffect(() => {
    if (pos) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    setPos({ x: w - BALL_SIZE - EDGE_GAP, y: Math.round(h * 0.6) });
  }, [pos]);

  const clampY = useCallback((y: number) => {
    const maxY = window.innerHeight - BALL_SIZE - EDGE_GAP;
    return Math.max(EDGE_GAP, Math.min(maxY, y));
  }, []);

  // 松手吸附：判断左边近还是右边近
  const snapToEdge = useCallback(() => {
    setPos((p) => {
      if (!p) return p;
      const w = window.innerWidth;
      const centerX = p.x + BALL_SIZE / 2;
      const toLeft = centerX - BALL_SIZE / 2 - EDGE_GAP;
      const toRight = w - BALL_SIZE - EDGE_GAP;
      const nextX = centerX < w / 2 ? toLeft : toRight;
      return { x: nextX, y: clampY(p.y) };
    });
  }, [clampY]);

  // 拖动 / 点击（pointer events 同时兼容鼠标和触摸）
  const onPointerDown = (e: React.PointerEvent) => {
    if (panelOpen) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos?.x ?? 0,
      originY: pos?.y ?? 0,
      lastX: e.clientX,
      lastY: e.clientY,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d?.dragging) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > CLICK_THRESHOLD || Math.abs(dy) > CLICK_THRESHOLD) d.moved = true;
    const w = window.innerWidth;
    let nx = d.originX + dx;
    nx = Math.max(EDGE_GAP, Math.min(w - BALL_SIZE - EDGE_GAP, nx));
    const ny = clampY(d.originY + dy);
    setPos({ x: nx, y: ny });
  };

  const onPointerUp = () => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (d.moved) {
      snapToEdge();
    } else {
      // 视为点击
      setPanelOpen(true);
    }
  };

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setError("");
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setSending(true);
    try {
      const resp = await fetch("/api/ai-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, site: ACTIVE_SITE }),
      });
      const body = await resp.json();
      if (!resp.ok || !body?.ok) {
        setError(body?.error ?? "发送失败");
      } else {
        setMessages([...nextMessages, { role: "assistant", content: body.data.reply }]);
      }
    } catch {
      setError("网络不可用");
    } finally {
      setSending(false);
    }
  };

  // 配置未启用 / 位置未初始化时不渲染
  if (!info || !info.enabled || !pos) return null;

  // 面板靠球所在的一侧对齐
  const ballOnLeft = pos.x < window.innerWidth / 2;
  const panelStyle: React.CSSProperties = ballOnLeft
    ? { left: pos.x + BALL_SIZE + 8, top: Math.max(16, pos.y - 80) }
    : { right: window.innerWidth - pos.x - BALL_SIZE + 8, top: Math.max(16, pos.y - 80) };

  return (
    <>
      {/* 悬浮球 */}
      <div
        ref={ballRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="fixed z-[80] flex cursor-grab touch-none select-none items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-2xl shadow-glow active:cursor-grabbing"
        style={{
          left: pos.x,
          top: pos.y,
          width: BALL_SIZE,
          height: BALL_SIZE,
          transition: dragRef.current?.dragging ? "none" : "left .25s ease, top .25s ease",
        }}
        title="AI 助手"
      >
        🤖
      </div>

      {/* 问答面板 */}
      {panelOpen && (
        <div
          className="fixed z-[81] flex w-[min(92vw,340px)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink-900/95 shadow-glow backdrop-blur-xl"
          style={{ ...panelStyle, height: "min(70vh, 480px)" }}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-indigo-500/30 to-pink-500/30 px-4 py-3">
            <div className="flex items-center gap-2 font-bold">
              <span>🤖</span> AI 助手
            </div>
            <button
              onClick={() => setPanelOpen(false)}
              className="rounded-lg px-2 py-1 text-sm text-slate-300 hover:bg-white/10"
              aria-label="关闭"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
            {messages.length === 0 && (
              <div className="rounded-xl bg-white/5 px-3 py-2 text-sm text-slate-300">
                你好！我是学习平台的 AI 助手，有什么可以帮你的？
              </div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.role === "user"
                      ? "bg-indigo-500/80 text-white"
                      : "bg-white/10 text-slate-100"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {sending && <div className="text-xs text-slate-400">正在思考…</div>}
            {error && <div className="text-xs text-rose-300">⚠ {error}</div>}
          </div>

          <div className="border-t border-white/10 p-2">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") send();
                }}
                placeholder="输入你的问题…"
                className="flex-1 rounded-xl bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-slate-500"
              />
              <button
                onClick={send}
                disabled={sending || !input.trim()}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                发送
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
