import { Router, Request, Response, NextFunction } from 'express';
import { expenseService } from '../services/expense.service.js';
import { ExpenseInput } from '../types/index.js';

const router = Router();

type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void>;

const asyncHandler =
  (fn: AsyncHandler) => (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const { category, status, billingCycle } = req.query as Record<
      string,
      string | undefined
    >;
    const expenses = await expenseService.list({
      category,
      status,
      billingCycle,
    });
    res.json(expenses);
  })
);

router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const expense = await expenseService.getById(String(req.params.id));
    res.json(expense);
  })
);

router.post(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as ExpenseInput;
    const expense = await expenseService.create(input);
    res.status(201).json(expense);
  })
);

router.put(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as Partial<ExpenseInput>;
    const expense = await expenseService.update(String(req.params.id), input);
    res.json(expense);
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    await expenseService.delete(String(req.params.id));
    res.status(204).send();
  })
);

export default router;
