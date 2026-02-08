import type { ILogger } from '@shared/domain/logger.interface';
import { describe, expect, it, jest } from '@jest/globals';
import { HealthCheckUseCase } from '@shared/application/health-check.use-case';

describe('healthcheckusecase', () => {
    it('should return health status', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const useCase = new HealthCheckUseCase(mockLogger);
        const result = useCase.execute();

        expect(result.status).toBe('ok');
        expect(result.timestamp).toBeDefined();
        expect(mockLogger.info).toHaveBeenCalledWith('Health check executed');
    });
});
