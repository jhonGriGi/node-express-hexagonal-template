import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import { CreateUserUseCase } from '@contexts/user/application/create-user';
import { User } from '@contexts/user/domain/user.entity';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';

describe('createuserusecase', () => {
    let mockRepository: UserRepository;
    let mockLogger: ILogger;

    beforeEach(() => {
        mockRepository = {
            create: jest.fn<(name: string, email: string) => Promise<User>>().mockResolvedValue(new User('1', 'John', 'john@example.com')),
            findById: jest.fn<(id: string) => Promise<User | null>>(),
            findAll: jest.fn<() => Promise<User[]>>(),
            update: jest.fn<(id: string, name: string, email: string) => Promise<User | null>>(),
            delete: jest.fn<(id: string) => Promise<boolean>>(),
        };

        mockLogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };
    });

    it('should create user successfully', async () => {
        const useCase = new CreateUserUseCase(mockRepository, mockLogger);
        const user = await useCase.execute('John', 'john@example.com');

        expect(user.name).toBe('John');
        expect(user.email).toBe('john@example.com');
        expect(mockRepository.create).toHaveBeenCalledWith('John', 'john@example.com');
        expect(mockLogger.info).toHaveBeenCalledTimes(2);
    });
});
