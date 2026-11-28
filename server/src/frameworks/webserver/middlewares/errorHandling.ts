import { NextFunction, Request, Response } from 'express';
import AppError from '../../../utils/appError';

const errorHandlingMiddleware = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log(err)
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (
    err.name === 'MongoServerError' &&
    (err as any).code === 11000 &&
    err.keyValue
  ) {
    const field = Object.keys(err.keyValue)[0];
    if (field === 'mobile') {
      res.status(409).json({
        status: 'error',
        message: 'Mobile already exists',
      });
    } else {
      res.status(409).json({
        status: 'error',
        message: 'Duplicate key error',
        error: err.keyValue,
      });
    }
  } else if (err.statusCode === 404) {
    res
      .status(err.statusCode)
      .json({ errors: err.status, message: err.message });
  } else {
    const isServerError = err.statusCode >= 500;
    res.status(err.statusCode).json({
      status: err.status,
      message:
        isServerError && process.env.NODE_ENV === 'production'
          ? 'Internal server error'
          : err.message,
    });
  }
};

export default errorHandlingMiddleware;
