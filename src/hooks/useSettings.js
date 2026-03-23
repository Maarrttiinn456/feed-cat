import { useState, useEffect } from 'react'
import { subscribeSettings } from '../lib/firestore'

export function useSettings() {
  const [settings, setSettings] = useState({ dailyLimitGrams: 250, catName: 'Kyubi' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeSettings((data) => {
      setSettings(data)
      setLoading(false)
    })
    return unsub
  }, [])

  return { settings, loading }
}
