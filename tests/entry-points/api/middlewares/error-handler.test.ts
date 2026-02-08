import type { NextFunction, Request, Response } from 'express';
import { errorHandler } from '@api/middlewares/error-handler';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import { AppError, NotFoundError } from '@shared/domain/errors';

// Mock del container
const mockLogger = {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
};

jest.mock('@config/di-container', () => ({
    container: {
        get: jest.fn().mockReturnValue(mockLogger),
    },
}));

describe('errorhandler', () => {
    let mockReq: Request;
    let mockRes: Response;
    let mockNext: NextFunction;

    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { path: '/test' } as Request;
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as unknown as Response;
        mockNext = jest.fn() as unknown as NextFunction;
    });

    it('should handle app error with correct status code', () => {
        const error = new NotFoundError('Resource not found');

        errorHandler(error, mockReq, mockRes, mockNext);

        expect(mockRes.status).toHaveBeenCalledWith(404);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: 'Resource not found',
            statusCode: 404,
        });
    });

    it('should handle generic error as 500', () => {
        const error = new Error('Something went wrong');

        errorHandler(error, mockReq, mockRes, mockNext);

        expect(mockRes.status).toHaveBeenCalledWith(500);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: 'Internal server error',
            statusCode: 500,
        });
    });

    it('should handle custom app error', () => {
        const error = new AppError(403, 'Forbidden');

        errorHandler(error, mockReq, mockRes, mockNext);

        expect(mockRes.status).toHaveBeenCalledWith(403);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: 'Forbidden',
            statusCode: 403,
        });
    });
});
