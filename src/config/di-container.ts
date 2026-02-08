import 'reflect-metadata'
import { container } from 'tsyringe'
import { HealthCheckUseCase } from '../shared/application/health-check.use-case'
import { PinoLogger } from '../shared/infrastructure/pino-logger'
import { LoggerProxy } from '../shared/infrastructure/logger-proxy'

export function setupDependencies() {
  // Registrar logger con proxy
  const pinoLogger = new PinoLogger()
  const loggerProxy = new LoggerProxy(pinoLogger)
  container.register('ILogger', { useValue: loggerProxy })

  // Registrar casos de uso
  container.register('HealthCheckUseCase', { useClass: HealthCheckUseCase })

  // Aquí se registrarían más dependencias:
  // container.register('UserRepository', { useClass: MongoUserRepository })
  // container.register('CreateUserUseCase', { useClass: CreateUserUseCase })
}

export { container }
