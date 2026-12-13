import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useFavouriteRoutes } from '../../hooks/useFavouriteRoutes'
import RouteDetailsModal from '../bus-routes/RouteDetailsModal'
import FavouriteRoutesList from './FavouriteRoutesList'

type FavouriteBusRoutesProps = {
  selectedRoute: string
  setSelectedRoute: (route: string) => void
}

type BusRouteOption = {
  id: number
  routeName: string
}

function FavouriteBusRoutes({
  selectedRoute,
  setSelectedRoute,
}: FavouriteBusRoutesProps) {
  const [newRoute, setNewRoute] = useState('')
  const [popupRoute, setPopupRoute] = useState<string | null>(null)
  const [busRoutes, setBusRoutes] = useState<BusRouteOption[]>([])
  const [catalogError, setCatalogError] = useState('')
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true)
  const { errorMessage, addFavourite } = useFavouriteRoutes()

  useEffect(() => {
    const controller = new AbortController()

    async function loadBusRoutes() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/bus-routes`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to load bus routes.')
        }

        const routes: BusRouteOption[] = await response.json()

        if (!controller.signal.aborted) {
          setBusRoutes(routes)
        }
      } catch {
        if (!controller.signal.aborted) {
          setCatalogError('Unable to load bus routes from the database.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingCatalog(false)
        }
      }
    }

    void loadBusRoutes()
    return () => controller.abort()
  }, [])

  async function handleAddFavourite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!newRoute) return

    await addFavourite(newRoute)
    setNewRoute('')
  }

  function openRouteDetails(routeName: string) {
    setSelectedRoute(routeName)
    setPopupRoute(routeName)
  }

  return (
    <section className="favourite-bus-routes">
      <h1>Favourite Bus Routes</h1>
      <p>Selected Route: {selectedRoute}</p>

      <form onSubmit={handleAddFavourite}>
        <label htmlFor="favourite-route">Bus Route</label>

        <select
          id="favourite-route"
          value={newRoute}
          disabled={isLoadingCatalog || busRoutes.length === 0}
          onChange={(event) => setNewRoute(event.target.value)}
        >
          <option value="">
            {isLoadingCatalog ? 'Loading routes…' : 'Select a route'}
          </option>

          {busRoutes.map(({ id, routeName }) => (
            <option key={id} value={routeName}>
              {routeName}
            </option>
          ))}
        </select>

        <button type="submit" disabled={!newRoute}>
          Add Favourite
        </button>
      </form>

      {catalogError && <p role="alert">{catalogError}</p>}
      {!isLoadingCatalog && !catalogError && busRoutes.length === 0 && (
        <p>No bus routes are available in the database.</p>
      )}

      <p role="status">{errorMessage}</p>

      <FavouriteRoutesList
        onSelect={openRouteDetails}
        onRemove={(routeName) => {
          if (popupRoute === routeName) setPopupRoute(null)
        }}
      />

      {popupRoute !== null && (
        <RouteDetailsModal
          key={popupRoute}
          routeName={popupRoute}
          onClose={() => setPopupRoute(null)}
        />
      )}
    </section>
  )
}

export default FavouriteBusRoutes