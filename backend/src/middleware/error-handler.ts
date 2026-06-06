import type { NextFunction, Request, Response } from 'express';
import { logger } from '@/lib/logger';

/** Catch-all for unmatched routes. */
export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Not Found' });
}

/**
 * Centralized error handler. Must keep the 4-argument signature so Express
 * recognizes it as an error-handling middleware.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const message = err instanceof Error ? err.message : 'Internal Server Error';
  logger.error({ err }, 'Unhandled error');
  res.status(500).json({ error: 'Internal Server Error', message });
}
