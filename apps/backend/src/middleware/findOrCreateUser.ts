import { Request, Response, NextFunction } from 'express';
import { getAuth } from '@clerk/express';
import { prisma } from '../prisma';

export async function findOrCreateUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: { id: userId }
    });

    next();
  } catch (error) {
    next(error);
  }
}