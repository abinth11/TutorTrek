import express, { Application } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import configKeys from '../../config';
import mongoSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: configKeys.NODE_ENV === 'development' ? 2000 : 200,
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again later.'
  },
  keyGenerator: (req) => req.ip
});

const expressConfig = (app: Application) => {
  // Development logging
  if (configKeys.NODE_ENV === 'development') {
    app.use(morgan('dev'));
  }
  app.set('trust proxy', 1);
  app.use(
    cors({
      origin: configKeys.ORIGIN_PORT || 'http://localhost:3000',
      credentials: true
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(limiter);
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          imgSrc: ["'self'", 'data:', 'https:'],
          frameSrc: ["'self'", 'https:']
        }
      }
    })
  );
  app.use(mongoSanitize());
};

export default expressConfig;
