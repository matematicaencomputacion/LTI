import express, { type Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { env } from '@/config/env';
import { logger } from '@/lib/logger';
import { healthRouter } from '@/routes/health';
import { errorHandler, notFoundHandler } from '@/middleware/error-handler';

/**
 * Builds the Express app without starting the HTTP listener,
 * so it can be imported directly in tests (Supertest).
 */
export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(express.json());
  app.use(pinoHttp({ logger }));

  app.use(healthRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
