import { inject, injectable } from 'tsyringe'
import type { UserRepository } from '@contexts/user/domain/user.repository'
import type { User } from '@contexts/user/domain/user.entity'
import { NotFoundError } from '@shared/domain/errors'

@injectable()
export class GetUserUseCase {
  constructor(
    @inject('UserRepository') private userRepository: UserRepository,
  ) {}

  async execute(id: string): Promise<User> {
    const user = await this.userRepository.findById(id)
    if (!user)
      throw new NotFoundError(`User with id ${id} not found`)
    return user
  }
}
