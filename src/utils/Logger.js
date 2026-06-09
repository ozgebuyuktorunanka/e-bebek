import winston from 'winston';
import path from 'path';

class Logger {
  constructor(options = {}) {
    const {
      level = process.env.LOG_LEVEL || 'info',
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

    const transports = [];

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
  static getInstance(options) {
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
  child(meta) {
    return this.winstonLogger.child(meta);
  }

  error(message, meta) {
    this.winstonLogger.error(message, meta);
  }

  warn(message, meta) {
    this.winstonLogger.warn(message, meta);
  }

  info(message, meta) {
    this.winstonLogger.info(message, meta);
  }

  http(message, meta) {
    this.winstonLogger.http(message, meta);
  }

  debug(message, meta) {
    this.winstonLogger.debug(message, meta);
  }

  /** Ham Winston örneğine ihtiyaç duyarsan. */
  get raw() {
    return this.winstonLogger;
  }
}

/** Tüm projede paylaşılan tek logger örneği. */
const logger = Logger.getInstance();

export { Logger, logger };