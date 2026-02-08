import type { User } from '@contexts/user/domain/user.entity';
import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { IGetAllUsersUseCase } from './user-use-cases.interface';

export class GetAllUsersUseCase implements IGetAllUsersUseCase {
    constructor(
        private userRepository: UserRepository,
    ) {}

    async execute(): Promise<User[]> {
        return this.userRepository.findAll();
    }
}
