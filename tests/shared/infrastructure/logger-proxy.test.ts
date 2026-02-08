import type { ILogger } from '@shared/domain/logger.interface';
import { describe, expect, it, jest } from '@jest/globals';
import { LoggerProxy } from '@shared/infrastructure/logger-proxy';

describe('loggerproxy', () => {
    it('should add context to log calls', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const proxy = new LoggerProxy(mockLogger);
        proxy.setContext('userId', '123');
        proxy.info('Test message', { extra: 'data' });

        expect(mockLogger.info).toHaveBeenCalledWith('Test message', { userId: '123', extra: 'data' });
    });

    it('should clear context', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const proxy = new LoggerProxy(mockLogger);
        proxy.setContext('userId', '123');
        proxy.clearContext();
        proxy.info('Test message');

        expect(mockLogger.info).toHaveBeenCalledWith('Test message', {});
    });

    it('should proxy error calls', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const proxy = new LoggerProxy(mockLogger);
        const error = new Error('Test error');
        proxy.error('Error occurred', error);

        expect(mockLogger.error).toHaveBeenCalledWith('Error occurred', error, {});
    });

    it('should proxy warn calls', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const proxy = new LoggerProxy(mockLogger);
        proxy.warn('Warning message');

        expect(mockLogger.warn).toHaveBeenCalledWith('Warning message', {});
    });

    it('should proxy debug calls', () => {
        const mockLogger: ILogger = {
            info: jest.fn(),
            error: jest.fn(),
            warn: jest.fn(),
            debug: jest.fn(),
        };

        const proxy = new LoggerProxy(mockLogger);
        proxy.debug('Debug message');

        expect(mockLogger.debug).toHaveBeenCalledWith('Debug message', {});
    });
});
