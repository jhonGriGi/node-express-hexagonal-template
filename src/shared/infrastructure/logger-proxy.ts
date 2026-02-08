import type { ILogger } from '@shared/domain/logger.interface';

export class LoggerProxy implements ILogger {
    private context: Record<string, any> = {};

    constructor(private target: ILogger) {}

    setContext(key: string, value: any): void {
        this.context[key] = value;
    }

    clearContext(): void {
        this.context = {};
    }

    info(message: string, context?: object): void {
        this.target.info(message, { ...this.context, ...context });
    }

    error(message: string, error?: Error, context?: object): void {
        this.target.error(message, error, { ...this.context, ...context });
    }

    warn(message: string, context?: object): void {
        this.target.warn(message, { ...this.context, ...context });
    }

    debug(message: string, context?: object): void {
        this.target.debug(message, { ...this.context, ...context });
    }
}
