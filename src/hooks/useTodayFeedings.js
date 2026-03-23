import { useState, useEffect } from 'react'
import { subscribeTodayFeedings, todayKey } from '../lib/firestore'

export function useTodayFeedings() {
  const [feedings, setFeedings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeTodayFeedings(todayKey(), (data) => {
      setFeedings(data)
      setLoading(false)
    })
    return unsub
  }, [])

  const totalGrams = feedings.reduce((sum, f) => sum + (f.amountGrams || 0), 0)

  return { feedings, totalGrams, loading }
}
