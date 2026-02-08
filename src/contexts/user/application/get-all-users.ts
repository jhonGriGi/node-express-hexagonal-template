import { inject, injectable } from 'tsyringe'
import type { UserRepository } from '@contexts/user/domain/user.repository'
import type { User } from '@contexts/user/domain/user.entity'

@injectable()
export class GetAllUsersUseCase {
  constructor(
    @inject('UserRepository') private userRepository: UserRepository,
  ) {}

  async execute(): Promise<User[]> {
    return this.userRepository.findAll()
  }
}
