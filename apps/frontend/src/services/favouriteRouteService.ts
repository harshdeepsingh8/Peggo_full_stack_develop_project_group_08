import type { FavouriteRoute } from '../types/FavouriteRoute'
import { favouriteRouteRepo } from '../repositories/favouriteRouteRepo'

export const favouriteRouteService = {
  async getAll(sessionToken: string): Promise<FavouriteRoute[]> {
    return await favouriteRouteRepo.getAll(sessionToken)
  },

  async isFavourite(
    routeName: string,
    sessionToken: string
  ): Promise<boolean> {
    const routes = await favouriteRouteRepo.getAll(sessionToken)

    return routes.some(
      (route) => route.routeName === routeName.trim()
    )
  },

  async add(
    routeName: string,
    sessionToken: string
  ): Promise<boolean> {
    const name = routeName.trim()

    if (name === '') {
      return false
    }

    if (await this.isFavourite(name, sessionToken)) {
      return false
    }

    await favouriteRouteRepo.create({
      id: 0,
      routeName: name,
    }, sessionToken)

    return true
  },

  async remove(
    id: number,
    sessionToken: string
  ): Promise<void> {
    await favouriteRouteRepo.delete(id, sessionToken)
  },

  async update(
    id: number,
    routeName: string,
    sessionToken: string
  ): Promise<boolean> {
    const name = routeName.trim()

    if (name === '') {
      return false
    }

    const route = await favouriteRouteRepo.getById(
      id,
      sessionToken
    )

    if (!route) {
      return false
    }

    await favouriteRouteRepo.update({
      ...route,
      routeName: name,
    }, sessionToken)

    return true
  },
}