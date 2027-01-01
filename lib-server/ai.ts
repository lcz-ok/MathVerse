// AI 配置 / 注册验证码的前后端共享类型与常量。
// 配置只保存在服务端（KV / 云端存储），前端永远拿不到 API Key 明文，
// 提问时由 /api/ai-proxy 用管理员配置的 Key 转发到真实模型接口。

export interface AiConfig {
  /** 是否启用 AI 悬浮球 */
  enabled: boolean;
  /** OpenAI 兼容的接口地址，例如 https://api.openai.com/v1/chat/completions */
  apiUrl: string;
  /** 模型名，例如 gpt-4o-mini / deepseek-chat */
  model: string;
  /** API Key（仅服务端保存与使用，不返回给前端） */
  apiKey: string;
  /** 机器人开场白 / 人设 */
  systemPrompt: string;
}

/** 注册验证码邮件的发件邮箱（管理员的 163 邮箱） */
export const MAIL_SENDER = "Lczdyx2026@163.com";

/**
 * SMTP 授权码（不是邮箱登录密码）。
 * 163 邮箱在网页版「设置 → POP3/SMTP/IMAP」里开启服务后会生成一串授权码，
 * 在这里填授权码，发送最稳定。
 */
export const MAIL_SMTP_AUTH_CODE = "UJVKa37qDerTZz9T";

/** 163 SMTP 发件服务器 */
export const MAIL_SMTP_HOST = "smtp.163.com";
export const MAIL_SMTP_PORT = 465;

export const DEFAULT_AI_CONFIG: AiConfig = {
  enabled: false,
  apiUrl: "",
  model: "",
  apiKey: "",
  systemPrompt: "你是这个学习平台的智能助手，回答简洁、友好、用中文。",
};

export const AI_CONFIG_DEFAULT_SYSTEM_PROMPT = DEFAULT_AI_CONFIG.systemPrompt;
