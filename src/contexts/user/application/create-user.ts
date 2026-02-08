import type { User } from '@contexts/user/domain/user.entity';
import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import type { ICreateUserUseCase } from './user-use-cases.interface';

export class CreateUserUseCase implements ICreateUserUseCase {
    constructor(
        private userRepository: UserRepository,
        private logger: ILogger,
    ) {}

    async execute(name: string, email: string): Promise<User> {
        this.logger.info('Creating user', { name, email });
        const user = await this.userRepository.create(name, email);
        this.logger.info('User created', { userId: user.id });
        return user;
    }
}
