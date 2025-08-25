export class AppError extends Error {
  public readonly statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleError = (err: AppError, res: any) => {
  const { message, statusCode } = err;
  res.status(statusCode).json({ success: false, message });
};