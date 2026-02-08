import { inject, injectable } from 'tsyringe'
import type { UserRepository } from '@contexts/user/domain/user.repository'
import type { User } from '@contexts/user/domain/user.entity'

@injectable()
export class GetUserUseCase {
  constructor(
    @inject('UserRepository') private userRepository: UserRepository,
  ) {}

  async execute(id: string): Promise<User | null> {
    return this.userRepository.findById(id)
  }
}
