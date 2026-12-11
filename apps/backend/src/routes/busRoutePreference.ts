import { clerkMiddleware, getAuth } from '@clerk/express';
import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

router.use(
  clerkMiddleware({
    authorizedParties: [process.env.FRONTEND_URL ?? 'http://localhost:5173'],
  })
);

router.get('/', async (req, res) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Sign in to load your default route.' });
    return;
  }

  const preference = await prisma.busRoutePreference.findUnique({
    where: { clerkUserId: userId },
    select: { routeName: true },
  });

  res.set('Cache-Control', 'no-store');
  res.json({ routeName: preference?.routeName ?? null });
});

router.put('/', async (req, res) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Sign in to save your default route.' });
    return;
  }

  const routeName =
    typeof req.body?.routeName === 'string' ? req.body.routeName.trim() : '';

  if (!/^Route [A-Z0-9]+(?: - [^\r\n]+)?$/.test(routeName) || routeName.length > 120) {
    res.status(400).json({ message: 'Choose a valid bus route.' });
    return;
  }

  const preference = await prisma.busRoutePreference.upsert({
    where: { clerkUserId: userId },
    create: { clerkUserId: userId, routeName },
    update: { routeName },
    select: { routeName: true },
  });

  res.json(preference);
});

export default router;