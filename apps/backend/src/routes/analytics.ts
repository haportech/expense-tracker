import { Router, Request, Response, NextFunction } from 'express';
import { analyticsService } from '../services/analytics.service.js';

const router = Router();

router.get(
  '/',
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const analytics = await analyticsService.compute();
      res.json(analytics);
    } catch (err) {
      next(err);
    }
  }
);

export default router;
