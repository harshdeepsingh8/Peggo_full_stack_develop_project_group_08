import type { FavouriteRoute } from '../types/FavouriteRoute';

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/favourite-routes`;

export const favouriteRouteRepo = {
  async getAll(sessionToken: string): Promise<FavouriteRoute[]> {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${sessionToken}`
      }
    });

    if (!response.ok) throw new Error('Unable to get routes');
    return response.json();
  },

  async getById(
    id: number,
    sessionToken: string
  ): Promise<FavouriteRoute | undefined> {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${sessionToken}`
      }
    });

    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error('Unable to get route');
    return response.json();
  },

  async create(
    route: FavouriteRoute,
    sessionToken: string
  ): Promise<void> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`
      },
      body: JSON.stringify({ routeName: route.routeName })
    });

    if (!response.ok) throw new Error('Unable to create route');
  },

  async update(
    route: FavouriteRoute,
    sessionToken: string
  ): Promise<void> {
    const response = await fetch(`${API_URL}/${route.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionToken}`
      },
      body: JSON.stringify({ routeName: route.routeName })
    });

    if (!response.ok) throw new Error('Unable to update route');
  },

  async delete(id: number, sessionToken: string): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${sessionToken}`
      }
    });

    if (!response.ok) throw new Error('Unable to delete route');
  }
};