import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

// CORS configuration
export const corsOptions: cors.CorsOptions = {
  origin: 'https://yourfrontenddomain.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

export const corsMiddleware = cors(corsOptions);