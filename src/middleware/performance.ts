import { Request, Response, NextFunction } from 'express';
import { getCache, setCache } from '../services/cache';

export const cacheMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedResponse = await getCache(key);
  if (cachedResponse) {
    return res.status(200).json(cachedResponse);
  }
  res.sendResponse = res.json;
  res.json = (body) => {
    setCache(key, body);
    res.sendResponse(body);
  };
  next();
};

export const monitorMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Request to ${req.path} took ${elapsedTimeInMs}ms`);
  });
  next();
};