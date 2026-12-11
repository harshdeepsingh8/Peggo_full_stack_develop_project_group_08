import { useSyncExternalStore, useState, useEffect } from 'react'
import { useAuth } from '@clerk/react'
import { favouriteRouteService } from '../services/favouriteRouteService'
import type { FavouriteRoute } from '../types/FavouriteRoute'

const emptyRoutes: FavouriteRoute[] = []
const routesBySession = new Map<string, FavouriteRoute[]>()
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

async function refreshSharedRoutes(
  sessionId: string,
  sessionToken: string
) {
  const routes = await favouriteRouteService.getAll(sessionToken)

  routesBySession.set(sessionId, routes)
  listeners.forEach((listener) => listener())
}

/**
 * Manages favourite routes for the authenticated user.
 */
export function useFavouriteRoutes() {
  const { isSignedIn, sessionId, getToken } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')

  const favouriteRoutes = useSyncExternalStore(
    subscribe,
    () => {
      if (!isSignedIn || !sessionId) {
        return emptyRoutes
      }

      return routesBySession.get(sessionId) ?? emptyRoutes
    }
  )

  useEffect(() => {
    let active = true

    async function loadRoutes() {
      if (!isSignedIn || !sessionId) {
        return
      }

      try {
        const token = await getToken()

        if (token && active) {
          await refreshSharedRoutes(sessionId, token)
        }
      } catch {
        if (active) {
          setErrorMessage('Unable to load favourite routes.')
        }
      }
    }

    setErrorMessage('')
    void loadRoutes()

    return () => {
      active = false
    }
  }, [isSignedIn, sessionId, getToken])

  async function refreshRoutes() {
    if (!isSignedIn || !sessionId) {
      return
    }

    const token = await getToken()

    if (token) {
      await refreshSharedRoutes(sessionId, token)
    }
  }

  async function addFavourite(routeName: string) {
    try {
      if (!isSignedIn || !sessionId) {
        return
      }

      const token = await getToken()

      if (!token) {
        return
      }

      const success = await favouriteRouteService.add(
        routeName,
        token
      )

      if (!success) {
        setErrorMessage('Please select a valid route that is not already saved.')
        return
      }

      setErrorMessage('')
      await refreshSharedRoutes(sessionId, token)
    } catch {
      setErrorMessage('Unable to add favourite route.')
    }
  }

  async function removeFavourite(id: number) {
    try {
      if (!isSignedIn || !sessionId) {
        return
      }

      const token = await getToken()

      if (!token) {
        return
      }

      await favouriteRouteService.remove(id, token)

      setErrorMessage('')
      await refreshSharedRoutes(sessionId, token)
    } catch {
      setErrorMessage('Unable to remove favourite route.')
    }
  }

  async function updateFavourite(id: number, routeName: string) {
    try {
      if (!isSignedIn || !sessionId) {
        return
      }

      const token = await getToken()

      if (!token) {
        return
      }

      const success = await favouriteRouteService.update(
        id,
        routeName,
        token
      )

      if (!success) {
        setErrorMessage('Unable to update favourite route.')
        return
      }

      setErrorMessage('')
      await refreshSharedRoutes(sessionId, token)
    } catch {
      setErrorMessage('Unable to update favourite route.')
    }
  }

  return {
    favouriteRoutes,
    errorMessage,
    addFavourite,
    removeFavourite,
    updateFavourite,
    refreshRoutes,
  }
}