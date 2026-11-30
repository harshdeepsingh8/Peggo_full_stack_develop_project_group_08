import type { Prisma } from '@prisma/client';
import { prisma } from '../prisma';

function toResponse(favourite: {
  id: number;
  busRouteId: number;
  busRoute: { routeName: string };
}) {
  return {
    id: favourite.id,
    busRouteId: favourite.busRouteId,
    routeName: favourite.busRoute.routeName
  };
}

function getOrCreateBusRoute(tx: Prisma.TransactionClient, routeName: string) {
  return tx.busRoute.upsert({
    where: { routeName },
    update: { routeName },
    create: { routeName }
  });
}

export const favouriteRoutesService = {
  async getAll() {
    const favourites = await prisma.favouriteRoute.findMany({
      include: { busRoute: true },
      orderBy: { id: 'asc' }
    });
    return favourites.map(toResponse);
  },

  async getById(id: number) {
    const favourite = await prisma.favouriteRoute.findUnique({
      where: { id },
      include: { busRoute: true }
    });
    return favourite ? toResponse(favourite) : null;
  },

  async create(routeName: string) {
    return prisma.$transaction(async (tx) => {
      const busRoute = await getOrCreateBusRoute(tx, routeName.trim());
      const favourite = await tx.favouriteRoute.create({
        data: { busRouteId: busRoute.id },
        include: { busRoute: true }
      });
      return toResponse(favourite);
    });
  },

  async update(id: number, routeName: string) {
    return prisma.$transaction(async (tx) => {
      const busRoute = await getOrCreateBusRoute(tx, routeName.trim());
      const favourite = await tx.favouriteRoute.update({
        where: { id },
        data: { busRouteId: busRoute.id },
        include: { busRoute: true }
      });
      return toResponse(favourite);
    });
  },

  async delete(id: number) {
    return prisma.favouriteRoute.delete({ where: { id } });
  }
};