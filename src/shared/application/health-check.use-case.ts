import { inject, injectable } from 'tsyringe'
import type { ILogger } from '../../shared/domain/logger.interface'

@injectable()
export class HealthCheckUseCase {
  constructor(
    @inject('ILogger') private logger: ILogger,
  ) {}

  execute(): { status: string, timestamp: string } {
    this.logger.info('Health check executed')
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    }
  }
}
