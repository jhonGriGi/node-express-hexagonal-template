import { describe, expect, it } from '@jest/globals';
import { AppError, BadRequestError, NotFoundError, UnauthorizedError } from '@shared/domain/errors';

describe('errors', () => {
    it('should create app error', () => {
        const error = new AppError(500, 'Internal error');

        expect(error.statusCode).toBe(500);
        expect(error.message).toBe('Internal error');
        expect(error.isOperational).toBe(true);
    });

    it('should create not found error', () => {
        const error = new NotFoundError('User not found');

        expect(error.statusCode).toBe(404);
        expect(error.message).toBe('User not found');
    });

    it('should create bad request error', () => {
        const error = new BadRequestError('Invalid data');

        expect(error.statusCode).toBe(400);
        expect(error.message).toBe('Invalid data');
    });

    it('should create unauthorized error', () => {
        const error = new UnauthorizedError('Unauthorized');

        expect(error.statusCode).toBe(401);
        expect(error.message).toBe('Unauthorized');
    });
});
