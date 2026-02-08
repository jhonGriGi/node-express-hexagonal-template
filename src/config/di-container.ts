import 'reflect-metadata'
import { container } from 'tsyringe'
import { HealthCheckUseCase } from '@shared/application/health-check.use-case'
import { PinoLogger } from '@shared/infrastructure/pino-logger'
import { LoggerProxy } from '@shared/infrastructure/logger-proxy'
import { InMemoryUserRepository } from '@contexts/user/infrastructure/in-memory-user.repository'
import { CreateUserUseCase } from '@contexts/user/application/create-user'
import { GetUserUseCase } from '@contexts/user/application/get-user'
import { GetAllUsersUseCase } from '@contexts/user/application/get-all-users'
import { UpdateUserUseCase } from '@contexts/user/application/update-user'
import { DeleteUserUseCase } from '@contexts/user/application/delete-user'

export function setupDependencies() {
  // Registrar logger con proxy
  const pinoLogger = new PinoLogger()
  const loggerProxy = new LoggerProxy(pinoLogger)
  container.register('ILogger', { useValue: loggerProxy })

  // Registrar repositorios como singleton
  container.registerSingleton('UserRepository', InMemoryUserRepository)

  // Registrar casos de uso
  container.register('HealthCheckUseCase', { useClass: HealthCheckUseCase })
  container.register('CreateUserUseCase', { useClass: CreateUserUseCase })
  container.register('GetUserUseCase', { useClass: GetUserUseCase })
  container.register('GetAllUsersUseCase', { useClass: GetAllUsersUseCase })
  container.register('UpdateUserUseCase', { useClass: UpdateUserUseCase })
  container.register('DeleteUserUseCase', { useClass: DeleteUserUseCase })
}

export { container }
