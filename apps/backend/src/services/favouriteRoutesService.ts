import { prisma } from '../prisma';

export const favouriteRoutesService = {
  async getAll(userId: string) {
    return await prisma.favouriteRoute.findMany({
      where: { userId }
    });
  },

  async getById(id: number, userId: string) {
    return await prisma.favouriteRoute.findFirst({
      where: { id, userId }
    });
  },

  async create(routeName: string, userId: string) {
    return await prisma.favouriteRoute.create({
      data: { routeName, userId }
    });
  },

  async update(id: number, routeName: string, userId: string) {
    return await prisma.favouriteRoute.update({
      where: { id, userId },
      data: { routeName }
    });
  },

  async delete(id: number, userId: string) {
    return await prisma.favouriteRoute.delete({
      where: { id, userId }
    });
  }
};