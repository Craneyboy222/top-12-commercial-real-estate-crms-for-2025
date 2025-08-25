import { Request, Response } from 'express';

export const healthCheck = async (_req: Request, res: Response): Promise<Response> => {
  try {
    return res.status(200).json({ status: 'Healthy' });
  } catch (error) {
    console.error('Error performing health check:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};