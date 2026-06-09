import winston, { Logger as WinstonLogger } from 'winston';
import path from 'path';

type LogLevel = 'error' | 'warn' | 'info' | 'http' | 'verbose' | 'debug' | 'silly';

interface LoggerOptions {
  /** Minimum log seviyesi. Env > option > 'info' önceliğiyle çözülür. */
  level?: LogLevel;
  /** Konsola yazılsın mı? (CI'da kapatmak isteyebilirsin) */
  console?: boolean;
  /** Dosyaya yazılsın mı? */
  file?: boolean;
  /** Log dosyalarının yazılacağı dizin. */
  logDir?: string;
}

class Logger {
  private static instance: Logger;
  private readonly winstonLogger: WinstonLogger;

  private constructor(options: LoggerOptions = {}) {
    const {
      level = (process.env.LOG_LEVEL as LogLevel) || 'info',
      console: enableConsole = true,
      file: enableFile = true,
      logDir = path.resolve(process.cwd(), 'logs'),
    } = options;

    // ── Ortak format: timestamp + hata stack'i + interpolation ──
    const baseFormat = winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
    );

    // ── Konsol için: renkli ve okunabilir tek satır ──
    const consoleFormat = winston.format.combine(
      baseFormat,
      winston.format.colorize({ all: true }),
      winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
        const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
        return `${timestamp} [${level}] ${stack || message}${metaStr}`;
      }),
    );

    // ── Dosya için: makine tarafından okunabilir JSON ──
    const fileFormat = winston.format.combine(baseFormat, winston.format.json());

    const transports: winston.transport[] = [];

    if (enableConsole) {
      transports.push(new winston.transports.Console({ format: consoleFormat }));
    }

    if (enableFile) {
      transports.push(
        // Tüm loglar
        new winston.transports.File({
          filename: path.join(logDir, 'combined.log'),
          format: fileFormat,
          maxsize: 5 * 1024 * 1024, // 5 MB
          maxFiles: 5,
          tailable: true,
        }),
        // Sadece error seviyesi
        new winston.transports.File({
          filename: path.join(logDir, 'error.log'),
          level: 'error',
          format: fileFormat,
          maxsize: 5 * 1024 * 1024,
          maxFiles: 5,
          tailable: true,
        }),
      );
    }

    this.winstonLogger = winston.createLogger({
      level,
      transports,
      // Test çalışırken yakalanmayan hatalarda process'in patlamaması için:
      exitOnError: false,
    });
  }

  /** Singleton erişimi. */
  public static getInstance(options?: LoggerOptions): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger(options);
    }
    return Logger.instance;
  }

  /**
   * Bağlam (context) içeren bir alt-logger döndürür.
   * Eklediğin alanlar o logger'dan çıkan tüm loglara otomatik iliştirilir.
   *   const log = logger.child({ test: 'login flow' });
   */
  public child(meta: Record<string, unknown>): WinstonLogger {
    return this.winstonLogger.child(meta);
  }

  public error(message: string, meta?: Record<string, unknown>): void {
    this.winstonLogger.error(message, meta);
  }

  public warn(message: string, meta?: Record<string, unknown>): void {
    this.winstonLogger.warn(message, meta);
  }

  public info(message: string, meta?: Record<string, unknown>): void {
    this.winstonLogger.info(message, meta);
  }

  public http(message: string, meta?: Record<string, unknown>): void {
    this.winstonLogger.http(message, meta);
  }

  public debug(message: string, meta?: Record<string, unknown>): void {
    this.winstonLogger.debug(message, meta);
  }

  /** Ham Winston örneğine ihtiyaç duyarsan. */
  public get raw(): WinstonLogger {
    return this.winstonLogger;
  }
}

/** Tüm projede paylaşılan tek logger örneği. */
export const logger = Logger.getInstance();

/** Özel yapılandırma gerekirse */
export { Logger, type LoggerOptions, type LogLevel };