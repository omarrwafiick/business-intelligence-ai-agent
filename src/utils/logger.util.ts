import { Logger } from "../interfaces/logger.interface.js";

export class ConsoleLogger implements Logger {
  constructor(private readonly context = "App") {}

  debug(msg: string, meta?: Record<string, unknown>) {
    console.debug(`[${this.timestamp()}] [DEBUG] [${this.context}] ${msg}`, meta ?? "");
  }

  info(msg: string, meta?: Record<string, unknown>) {
    console.info(`[${this.timestamp()}] [INFO] [${this.context}] ${msg}`, meta ?? "");
  }

  warn(msg: string, meta?: Record<string, unknown>) {
    console.warn(`[${this.timestamp()}] [WARN] [${this.context}] ${msg}`, meta ?? "");
  }

  error(msg: string, err?: unknown, meta?: Record<string, unknown>) {
    console.error(`[${this.timestamp()}] [ERROR] [${this.context}] ${msg}`, {
      ...meta,
      error: err instanceof Error ? { message: err.message, stack: err.stack } : err,
    });
  }

  private timestamp(): string {
    return new Date().toISOString();
  }
}
