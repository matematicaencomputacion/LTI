import { Router } from 'express';
import { isDatabaseHealthy } from '@/lib/prisma';

export const healthRouter = Router();

healthRouter.get('/health', async (_req, res, next) => {
  try {
    const db = await isDatabaseHealthy();
    res.status(200).json({ status: 'ok', db });
  } catch (err) {
    next(err);
  }
});
