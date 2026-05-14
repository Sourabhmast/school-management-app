import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';

export const setupSecurity = (app) => {
  // 1. Security Headers
  app.use(helmet());

  // 2. CORS configuration
  app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // 3. Global Rate Limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: { success: false, message: 'Too many requests, please try again later.' }
  });
  app.use('/api/', limiter);

  // 4. Aggressive Rate Limiting for Auth
  const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 login attempts per hour
    skipSuccessfulRequests: true,
    message: { success: false, message: 'Too many failed login attempts, please try again in an hour.' }
  });
  app.use('/api/auth/login', authLimiter);
};
