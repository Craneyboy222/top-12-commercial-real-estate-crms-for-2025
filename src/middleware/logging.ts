import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

// Logging middleware using morgan
export const loggingMiddleware = morgan(':method :url :status :res[content-length] - :response-time ms', {
  skip: (req: Request, res: Response) => res.statusCode < 400
});