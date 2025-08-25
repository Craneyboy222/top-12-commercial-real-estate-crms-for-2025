import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import xssClean from 'xss-clean';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

// Rate limiting middleware
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

// CORS configuration
export const configureCors = cors({
  origin: ['https://yourdomain.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
});

// Security headers
export const securityHeaders = helmet();

// XSS Protection
export const xssProtection = xssClean();

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Password comparison
export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};

// Input validation and sanitization
export const validateInput = (req: Request, res: Response, next: NextFunction) => {
  // Implement input validation logic here
  next();
};

// Audit logging
export const auditLogger = (req: Request, res: Response, next: NextFunction) => {
  const auditLog = {
    id: uuidv4(),
    method: req.method,
    url: req.originalUrl,
    userId: req.user ? req.user.id : 'anonymous',
    timestamp: new Date().toISOString()
  };
  console.log('Audit Log:', auditLog);
  next();
};

// Session management
export const sessionTimeout = (req: Request, res: Response, next: NextFunction) => {
  const maxIdleTime = 30 * 60 * 1000; // 30 minutes
  if (req.session) {
    const now = Date.now();
    if (now - req.session.lastAccess > maxIdleTime) {
      req.session.destroy(err => {
        if (err) {
          return next(err);
        }
        res.status(401).json({ message: 'Session timed out, please log in again.' });
      });
    } else {
      req.session.lastAccess = now;
      next();
    }
  } else {
    next();
  }
};