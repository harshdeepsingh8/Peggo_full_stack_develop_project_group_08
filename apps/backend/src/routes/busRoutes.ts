import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

router.get('/', async (_req, res) => {
  const routes = await prisma.busRoute.findMany({
    select: { id: true, routeName: true },
    orderBy: { routeName: 'asc' },
  });

  res.json(routes);
});

export default router;