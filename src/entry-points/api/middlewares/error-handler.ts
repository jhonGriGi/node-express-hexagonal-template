import type { ILogger } from '@shared/domain/logger.interface';
import type { NextFunction, Request, Response } from 'express';
import { container } from '@config/di-container';
import { AppError } from '@shared/domain/errors';

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
    const logger = container.get<ILogger>('ILogger');

    if (err instanceof AppError) {
        logger.warn(err.message, { statusCode: err.statusCode, path: req.path });
        return res.status(err.statusCode).json({
            error: err.message,
            statusCode: err.statusCode,
        });
    }

    logger.error('Unhandled error', err, { path: req.path });
    res.status(500).json({
        error: 'Internal server error',
        statusCode: 500,
    });
}
