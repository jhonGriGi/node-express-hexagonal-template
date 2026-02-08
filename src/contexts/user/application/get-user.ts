import type { User } from '@contexts/user/domain/user.entity';
import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { IGetUserUseCase } from './user-use-cases.interface';
import { NotFoundError } from '@shared/domain/errors';

export class GetUserUseCase implements IGetUserUseCase {
    constructor(
        private userRepository: UserRepository,
    ) {}

    async execute(id: string): Promise<User> {
        const user = await this.userRepository.findById(id);
        if (!user)
            throw new NotFoundError(`User with id ${id} not found`);
        return user;
    }
}
