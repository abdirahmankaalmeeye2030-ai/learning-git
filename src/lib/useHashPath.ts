import { useCallback, useEffect, useState } from 'react'

function normalize(hash: string): string {
  const path = hash.replace(/^#/, '')
  return path || '/'
}

/** Minimal dependency-free hash router: avoids pulling in react-router for a five-screen app. */
export function useHashPath(): [string, (path: string) => void] {
  const [path, setPath] = useState(() => normalize(window.location.hash))

  useEffect(() => {
    const onChange = () => setPath(normalize(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((next: string) => {
    window.location.hash = next
  }, [])

  return [path, navigate]
}
