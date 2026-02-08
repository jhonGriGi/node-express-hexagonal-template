import type { User } from '@contexts/user/domain/user.entity';
import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import { DeleteUserUseCase } from '@contexts/user/application/delete-user';
import { describe, expect, it, jest } from '@jest/globals';

describe('deleteuserusecase', () => {
    it('should delete user successfully', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>().mockResolvedValue(true),
        };

        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const useCase = new DeleteUserUseCase(mockRepository, mockLogger);
        await useCase.execute('1');

        expect(mockRepository.delete).toHaveBeenCalledWith('1');
        expect(mockLogger.info).toHaveBeenCalledTimes(2);
    });

    it('should throw not found error when user does not exist', async () => {
        const mockRepository: UserRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>(),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>().mockResolvedValue(false),
        };

        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const useCase = new DeleteUserUseCase(mockRepository, mockLogger);

        await expect(useCase.execute('999')).rejects.toThrow('User with id 999 not found');
    });
});
