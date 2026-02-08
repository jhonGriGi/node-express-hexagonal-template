import { inject, injectable } from 'tsyringe'
import type { UserRepository } from '@contexts/user/domain/user.repository'
import type { ILogger } from '@shared/domain/logger.interface'

@injectable()
export class DeleteUserUseCase {
  constructor(
    @inject('UserRepository') private userRepository: UserRepository,
    @inject('ILogger') private logger: ILogger,
  ) {}

  async execute(id: string): Promise<boolean> {
    this.logger.info('Deleting user', { userId: id })
    const deleted = await this.userRepository.delete(id)
    if (deleted)
      this.logger.info('User deleted', { userId: id })
    return deleted
  }
}
