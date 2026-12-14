import type { Request, Response } from 'express';
import { getAuth } from '@clerk/express';
import { favouriteRoutesService } from '../services/favouriteRoutesService';

export const getFavouriteRoutes = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const routes = await favouriteRoutesService.getAll(userId);
  res.json(routes);
};

export const getFavouriteRoute = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const route = await favouriteRoutesService.getById(
    Number(req.params.id),
    userId
  );

  if (!route) {
    res.status(404).json({ message: 'Route not found' });
    return;
  }

  res.json(route);
};

export const createFavouriteRoute = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const route = await favouriteRoutesService.create(
    req.body.routeName,
    userId
  );

  res.status(201).json(route);
};

export const updateFavouriteRoute = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const id = Number(req.params.id);
  const existing = await favouriteRoutesService.getById(id, userId);

  if (!existing) {
    res.status(404).json({ message: 'Route not found' });
    return;
  }

  const route = await favouriteRoutesService.update(
    id,
    req.body.routeName,
    userId
  );

  res.json(route);
};

export const deleteFavouriteRoute = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const id = Number(req.params.id);
  const existing = await favouriteRoutesService.getById(id, userId);

  if (!existing) {
    res.status(404).json({ message: 'Route not found' });
    return;
  }

  await favouriteRoutesService.delete(id, userId);
  res.status(204).send();
};