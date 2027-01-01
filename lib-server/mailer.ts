// 极简 SMTP 客户端（Node 内置 net/tls 实现），用于通过 163 邮箱
// 向新注册用户的邮箱发送验证码邮件。不依赖任何第三方 npm 包，
// 方便在 Vercel serverless 与本地 server.mjs 两种环境下运行。
//
// 163 的发件认证优先使用「SMTP 授权码」（在 163 网页邮箱
// 设置 → POP3/SMTP/IMAP 里开启并生成）；授权码为空时回退用邮箱密码尝试。

import tls from "node:tls";

export interface SendMailOptions {
  host: string;
  port: number;
  /** 发件邮箱 */
  user: string;
  /** SMTP 授权码或邮箱密码 */
  pass: string;
  /** 收件邮箱 */
  to: string;
  subject: string;
  /** 邮件正文（纯文本，自动按 UTF-8 Base64 编码） */
  text: string;
}

function encodeUtf8Base64(input: string): string {
  return Buffer.from(input, "utf8").toString("base64");
}

function encodeSubject(subject: string): string {
  // 中文主题需要 RFC 2047 编码，否则 163 会拒收或乱码
  return `=?UTF-8?B?${encodeUtf8Base64(subject)}?=`;
}

class SmtpConnection {
  socket: tls.TLSSocket;
  constructor(socket: tls.TLSSocket) {
    this.socket = socket;
  }

  command(cmd: string, expect = 250): Promise<void> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`SMTP 超时: ${cmd}`)), 15000);
      const onData = () => {
        const text = this.socket.read();
        if (!text) return;
        const line = text.toString("utf8").trim();
        const code = Number(line.slice(0, 3));
        clearTimeout(timer);
        this.socket.off("readable", onData);
        if (code >= 200 && code < 300) resolve();
        else reject(new Error(`SMTP ${cmd} 被拒绝: ${line}`));
      };
      this.socket.on("readable", onData);
      this.socket.write(`${cmd}\r\n`);
    });
  }

  greet(): Promise<string> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("SMTP 等待问候超时")), 15000);
      const onData = () => {
        const text = this.socket.read();
        if (!text) return;
        clearTimeout(timer);
        this.socket.off("readable", onData);
        resolve(text.toString("utf8").trim());
      };
      this.socket.on("readable", onData);
    });
  }

  close() {
    try {
      this.socket.end();
    } catch {
      // ignore
    }
  }
}

export async function sendMail(opts: SendMailOptions): Promise<void> {
  const socket = await new Promise<tls.TLSSocket>((resolve, reject) => {
    const s = tls.connect({ host: opts.host, port: opts.port, rejectUnauthorized: false }, () => resolve(s));
    s.once("error", (e) => reject(new Error(`无法连接 ${opts.host}:${opts.port} — ${e.message}`)));
    setTimeout(() => reject(new Error(`连接 ${opts.host}:${opts.port} 超时`)), 15000);
  });

  const conn = new SmtpConnection(socket);
  try {
    await conn.greet();
    await conn.command(`EHLO ${opts.host}`);
    await conn.command("AUTH LOGIN");
    await conn.command(Buffer.from(opts.user, "utf8").toString("base64"));
    await conn.command(Buffer.from(opts.pass, "utf8").toString("base64"));
    await conn.command(`MAIL FROM:<${opts.user}>`);
    await conn.command(`RCPT TO:<${opts.to}>`);
    await conn.command("DATA");

    const headers = [
      `From: ${encodeSubject("学习平台")} <${opts.user}>`,
      `To: <${opts.to}>`,
      `Subject: ${encodeSubject(opts.subject)}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      `Content-Transfer-Encoding: base64`,
      "",
    ].join("\r\n");
    const body = encodeUtf8Base64(opts.text);
    // DATA 内容里的行首 "." 要转义为 ".."
    const payload = `${headers}${body}\r\n.`;
    await conn.command(payload);
    await conn.command("QUIT");
  } finally {
    conn.close();
  }
}
