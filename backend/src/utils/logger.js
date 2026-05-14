import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: 'school-management-api' },
  transports: [
    // 1. Console for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    // 2. Error logs to file
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    // 3. Combined logs to file
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

export default logger;
