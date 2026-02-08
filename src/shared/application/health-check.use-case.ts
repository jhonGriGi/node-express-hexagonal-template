import type { ILogger } from '@shared/domain/logger.interface';

export class HealthCheckUseCase {
    constructor(
        private logger: ILogger,
    ) {}

    execute(): { status: string; timestamp: string } {
        this.logger.info('Health check executed');
        return {
            status: 'ok',
            timestamp: new Date().toISOString(),
        };
    }
}
