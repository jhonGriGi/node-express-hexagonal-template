import type { UserRepository } from '@contexts/user/domain/user.repository';
import { GetAllUsersUseCase } from '@contexts/user/application/get-all-users';
import { User } from '@contexts/user/domain/user.entity';
import { describe, expect, it, jest } from '@jest/globals';

describe('getallusersusecase', () => {
    it('should get all users', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>().mockResolvedValue([
                new User('1', 'John', 'john@example.com'),
                new User('2', 'Jane', 'jane@example.com'),
            ]),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        const useCase = new GetAllUsersUseCase(mockRepository);
        const users = await useCase.execute();

        expect(users).toHaveLength(2);
        expect(mockRepository.findAll).toHaveBeenCalled();
    });
});
