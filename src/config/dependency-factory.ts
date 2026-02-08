import type { UserRepository } from '@contexts/user/domain/user.repository';
import type { ILogger } from '@shared/domain/logger.interface';
import { CreateUserUseCase } from '@contexts/user/application/create-user';
import { DeleteUserUseCase } from '@contexts/user/application/delete-user';
import { GetAllUsersUseCase } from '@contexts/user/application/get-all-users';
import { GetUserUseCase } from '@contexts/user/application/get-user';
import { UpdateUserUseCase } from '@contexts/user/application/update-user';
import { InMemoryUserRepository } from '@contexts/user/infrastructure/in-memory-user.repository';
import { HealthCheckUseCase } from '@shared/application/health-check.use-case';
import { LoggerProxy } from '@shared/infrastructure/logger-proxy';
import { PinoLogger } from '@shared/infrastructure/pino-logger';

class DependencyFactory {
    private static instance: DependencyFactory;
    private logger: ILogger;
    private userRepository: UserRepository;

    private constructor() {
    // Inicializar dependencias
        const pinoLogger = new PinoLogger();
        this.logger = new LoggerProxy(pinoLogger);
        this.userRepository = new InMemoryUserRepository();
    }

    static getInstance(): DependencyFactory {
        if (!DependencyFactory.instance) {
            DependencyFactory.instance = new DependencyFactory();
        }
        return DependencyFactory.instance;
    }

    getLogger(): ILogger {
        return this.logger;
    }

    getUserRepository(): UserRepository {
        return this.userRepository;
    }

    createHealthCheckUseCase(): HealthCheckUseCase {
        return new HealthCheckUseCase(this.logger);
    }

    createCreateUserUseCase(): CreateUserUseCase {
        return new CreateUserUseCase(this.userRepository, this.logger);
    }

    createGetUserUseCase(): GetUserUseCase {
        return new GetUserUseCase(this.userRepository);
    }

    createGetAllUsersUseCase(): GetAllUsersUseCase {
        return new GetAllUsersUseCase(this.userRepository);
    }

    createUpdateUserUseCase(): UpdateUserUseCase {
        return new UpdateUserUseCase(this.userRepository, this.logger);
    }

    createDeleteUserUseCase(): DeleteUserUseCase {
        return new DeleteUserUseCase(this.userRepository, this.logger);
    }
}

export const dependencyFactory = DependencyFactory.getInstance();
