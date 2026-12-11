import { useAuth } from '@clerk/react'
import { useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

type DefaultBusRouteProps = {
  selectedRoute: string
  setSelectedRoute: Dispatch<SetStateAction<string>>
}

const preferenceUrl = `${import.meta.env.VITE_API_BASE_URL}/api/bus-route-preference`

export default function DefaultBusRoute({
  selectedRoute,
  setSelectedRoute,
}: DefaultBusRouteProps) {
  const { getToken } = useAuth()
  const initialSelection = useRef(selectedRoute)
  const [defaultRoute, setDefaultRoute] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDefaultRoute() {
      try {
        const token = await getToken()
        if (!token) throw new Error('No Clerk session token.')

        const response = await fetch(preferenceUrl, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })

        if (!response.ok) throw new Error('Could not load default route.')

        const { routeName }: { routeName: string | null } = await response.json()

        if (!controller.signal.aborted) {
          setDefaultRoute(routeName)

          if (routeName) {
            const selectionAtOpen = initialSelection.current
            setSelectedRoute((current) =>
              current === selectionAtOpen ? routeName : current,
            )
          }
        }
      } catch {
        if (!controller.signal.aborted) {
          setMessage('Could not load your default route.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadDefaultRoute()
    return () => controller.abort()
  }, [getToken, setSelectedRoute])

  async function saveDefaultRoute() {
    setIsSaving(true)
    setMessage('')

    try {
      const token = await getToken()
      if (!token) throw new Error('No Clerk session token.')

      const response = await fetch(preferenceUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ routeName: selectedRoute }),
      })

      if (!response.ok) throw new Error('Could not save default route.')

      const { routeName }: { routeName: string } = await response.json()
      setDefaultRoute(routeName)
      setMessage(`${routeName} is now your default route.`)
    } catch {
      setMessage('Could not save your default route. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="default-bus-route">
      {defaultRoute && <p>My default route: {defaultRoute}</p>}

      <button
        type="button"
        disabled={
          isLoading ||
          isSaving ||
          !selectedRoute.startsWith('Route ') ||
          selectedRoute === defaultRoute
        }
        onClick={() => void saveDefaultRoute()}
      >
        {isSaving ? 'Saving…' : 'Set as my default route'}
      </button>

      {message && <p role="status">{message}</p>}
    </div>
  )
}