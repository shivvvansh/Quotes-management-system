import { Request, Response, NextFunction } from 'express';
import config from '../config';

interface AppError extends Error {
  statusCode?: number;
  errors?: any[];
  code?: string;
}

/**
 * Custom error class for API errors
 */
export class ApiError extends Error implements AppError {
  statusCode: number;
  errors?: any[];
  code?: string;

  constructor(statusCode: number, message: string, errors?: any[], code?: string) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, errors?: any[]) {
    return new ApiError(400, message, errors, 'BAD_REQUEST');
  }

  static unauthorized(message: string = 'Unauthorized') {
    return new ApiError(401, message, undefined, 'UNAUTHORIZED');
  }

  static forbidden(message: string = 'Forbidden') {
    return new ApiError(403, message, undefined, 'FORBIDDEN');
  }

  static notFound(message: string = 'Resource not found') {
    return new ApiError(404, message, undefined, 'NOT_FOUND');
  }

  static conflict(message: string, errors?: any[]) {
    return new ApiError(409, message, errors, 'CONFLICT');
  }

  static internal(message: string = 'Internal server error') {
    return new ApiError(500, message, undefined, 'INTERNAL_SERVER_ERROR');
  }
}

/**
 * Global error handler middleware
 */
export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Default error values
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong';
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';
  const errors = err.errors;

  // Log the error in development
  if (config.isDev()) {
    console.error('ERROR:', err);
  }

  // Send error response
  res.status(statusCode).json({
    status: 'error',
    code: errorCode,
    message,
    errors: errors || undefined,
    stack: config.isDev() ? err.stack : undefined
  });
};

/**
 * Not found handler middleware - catch 404 errors
 */
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  const error = ApiError.notFound(`Cannot ${req.method} ${req.originalUrl}`);
  next(error);
};

export default errorHandler;