import type { User } from '@contexts/user/domain/user.entity';
import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import type { IUpdateUserUseCase } from './user-use-cases.interface';
import { NotFoundError } from '@shared/domain/errors';

export class UpdateUserUseCase implements IUpdateUserUseCase {
    constructor(
        private userRepository: UserRepository,
        private logger: ILogger,
    ) {}

    async execute(id: string, name: string, email: string): Promise<User> {
        this.logger.info('Updating user', { userId: id });
        const user = await this.userRepository.update(id, name, email);
        if (!user)
            throw new NotFoundError(`User with id ${id} not found`);
        this.logger.info('User updated', { userId: id });
        return user;
    }
}
