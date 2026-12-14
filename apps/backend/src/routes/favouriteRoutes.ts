import { Router } from 'express';
import { validateRequest } from '../validate';
import { findOrCreateUser } from '../middleware/findOrCreateUser';

import {
  getFavouriteRoutes,
  getFavouriteRoute,
  createFavouriteRoute,
  updateFavouriteRoute,
  deleteFavouriteRoute
} from '../controllers/favouriteRoutesController';

const router = Router();

router.use(findOrCreateUser);

router.get('/', getFavouriteRoutes);
router.get('/:id', getFavouriteRoute);
router.post('/', validateRequest, createFavouriteRoute);
router.put('/:id', validateRequest, updateFavouriteRoute);
router.delete('/:id', deleteFavouriteRoute);

export default router;