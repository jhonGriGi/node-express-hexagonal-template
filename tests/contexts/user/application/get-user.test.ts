import type { UserRepository } from '@contexts/user/domain/user.repository';
import { GetUserUseCase } from '@contexts/user/application/get-user';
import { User } from '@contexts/user/domain/user.entity';
import { describe, expect, it, jest } from '@jest/globals';

describe('getuserusecase', () => {
    it('should get user by id', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>().mockResolvedValue(new User('1', 'John', 'john@example.com')),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        const useCase = new GetUserUseCase(mockRepository);
        const user = await useCase.execute('1');

        expect(user.id).toBe('1');
        expect(mockRepository.findById).toHaveBeenCalledWith('1');
    });

    it('should throw not found error when user does not exist', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>().mockResolvedValue(null),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        const useCase = new GetUserUseCase(mockRepository);

        await expect(useCase.execute('999')).rejects.toThrow('User with id 999 not found');
    });
});
