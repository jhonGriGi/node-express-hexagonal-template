import type { Request, Response, NextFunction } from 'express'
import { AppError } from '@shared/domain/errors'
import { container } from '../../../config/di-container'
import type { ILogger } from '@shared/domain/logger.interface'

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  const logger = container.resolve<ILogger>('ILogger')

  if (err instanceof AppError) {
    logger.warn(err.message, { statusCode: err.statusCode, path: req.path })
    return res.status(err.statusCode).json({
      error: err.message,
      statusCode: err.statusCode,
    })
  }

  logger.error('Unhandled error', err, { path: req.path })
  res.status(500).json({
    error: 'Internal server error',
    statusCode: 500,
  })
}
