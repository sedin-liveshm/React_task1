import { useEffect, useRef, useState } from 'react'
import { notifications } from '../data/notifications'
import { normalizeQuery } from '../utils/helpers'

const MIN_DELAY = 300
const MAX_DELAY = 1200

export default function useFetch(query) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const latestRequestRef = useRef(0)
  const lastQueryRef = useRef('')

  useEffect(() => {
    const normalized = normalizeQuery(query)

    if (!normalized) {
      setResults([])
      setLoading(false)
      setHasSearched(false)
      lastQueryRef.current = ''
      return
    }

    if (normalized === lastQueryRef.current) {
      return
    }

    lastQueryRef.current = normalized
    setLoading(true)
    setHasSearched(true)

    const requestId = latestRequestRef.current + 1
    latestRequestRef.current = requestId

    const delay =
      MIN_DELAY + Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY + 1))

    const timer = setTimeout(() => {
      const filtered = notifications.filter((notification) => {
        const importantLabel = notification.isImportant ? 'important' : ''
        const haystack = `${notification.type} ${notification.message} ${notification.user.name} ${importantLabel}`
        return normalizeQuery(haystack).includes(normalized)
      })

      if (latestRequestRef.current !== requestId) {
        return
      }

      setResults(filtered)
      setLoading(false)
    }, delay)

    return () => clearTimeout(timer)
  }, [query])

  return { results, loading, hasSearched }
}
