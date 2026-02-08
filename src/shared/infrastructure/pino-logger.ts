import type { ILogger } from '@shared/domain/logger.interface';
import { config } from '@config/config';
import pino from 'pino';

export class PinoLogger implements ILogger {
    private logger = pino({
        level: config.logger.level,
        transport: config.env !== 'production'
            ? { target: 'pino-pretty', options: { colorize: true } }
            : undefined,
    });

    info(message: string, context?: object): void {
        this.logger.info(context, message);
    }

    error(message: string, error?: Error, context?: object): void {
        this.logger.error({ ...context, err: error }, message);
    }

    warn(message: string, context?: object): void {
        this.logger.warn(context, message);
    }

    debug(message: string, context?: object): void {
        this.logger.debug(context, message);
    }
}
