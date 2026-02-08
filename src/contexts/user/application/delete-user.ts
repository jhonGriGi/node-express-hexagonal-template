import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import type { IDeleteUserUseCase } from './user-use-cases.interface';
import { NotFoundError } from '@shared/domain/errors';

export class DeleteUserUseCase implements IDeleteUserUseCase {
    constructor(
        private userRepository: UserRepository,
        private logger: ILogger,
    ) {}

    async execute(id: string): Promise<void> {
        this.logger.info('Deleting user', { userId: id });
        const deleted = await this.userRepository.delete(id);
        if (!deleted)
            throw new NotFoundError(`User with id ${id} not found`);
        this.logger.info('User deleted', { userId: id });
    }
}
