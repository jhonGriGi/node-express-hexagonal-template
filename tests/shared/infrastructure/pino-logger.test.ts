import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { PinoLogger } from '@shared/infrastructure/pino-logger';

describe('pinologger', () => {
    let logger: PinoLogger;

    beforeEach(() => {
        logger = new PinoLogger();
    });

    it('should log info message', () => {
        const spy = jest.spyOn(logger.logger, 'info');
        logger.info('Test message', { key: 'value' });
        expect(spy).toHaveBeenCalled();
    });

    it('should log error message', () => {
        const spy = jest.spyOn(logger.logger, 'error');
        const error = new Error('Test error');
        logger.error('Error occurred', error, { key: 'value' });
        expect(spy).toHaveBeenCalled();
    });

    it('should log warn message', () => {
        const spy = jest.spyOn(logger.logger, 'warn');
        logger.warn('Warning message', { key: 'value' });
        expect(spy).toHaveBeenCalled();
    });

    it('should log debug message', () => {
        const spy = jest.spyOn(logger.logger, 'debug');
        logger.debug('Debug message', { key: 'value' });
        expect(spy).toHaveBeenCalled();
    });
});
