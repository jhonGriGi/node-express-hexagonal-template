import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import { UpdateUserUseCase } from '@contexts/user/application/update-user';
import { User } from '@contexts/user/domain/user.entity';
import { describe, expect, it, jest } from '@jest/globals';

describe('updateuserusecase', () => {
    it('should update user successfully', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>().mockResolvedValue(new User('1', 'Jane', 'jane@example.com')),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const useCase = new UpdateUserUseCase(mockRepository, mockLogger);
        const user = await useCase.execute('1', 'Jane', 'jane@example.com');

        expect(user.name).toBe('Jane');
        expect(mockRepository.update).toHaveBeenCalledWith('1', 'Jane', 'jane@example.com');
    });

    it('should throw not found error when user does not exist', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>().mockResolvedValue(null),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const useCase = new UpdateUserUseCase(mockRepository, mockLogger);

        await expect(useCase.execute('999', 'Jane', 'jane@example.com')).rejects.toThrow('User with id 999 not found');
    });
});
