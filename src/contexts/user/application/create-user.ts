import { inject, injectable } from 'tsyringe'
import type { UserRepository } from '@contexts/user/domain/user.repository'
import type { User } from '@contexts/user/domain/user.entity'
import type { ILogger } from '@shared/domain/logger.interface'

@injectable()
export class CreateUserUseCase {
  constructor(
    @inject('UserRepository') private userRepository: UserRepository,
    @inject('ILogger') private logger: ILogger,
  ) {}

  async execute(name: string, email: string): Promise<User> {
    this.logger.info('Creating user', { name, email })
    const user = await this.userRepository.create(name, email)
    this.logger.info('User created', { userId: user.id })
    return user
  }
}
