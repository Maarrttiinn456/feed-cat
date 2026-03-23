import { useState, useEffect } from 'react'
import { subscribeTodayFeedings, todayKey } from '../lib/firestore'

export function useTodayFeedings() {
  const [feedings, setFeedings] = useState([])
  const [loading, setLoading] = useState(true)
  const [dateKey, setDateKey] = useState(todayKey)

  useEffect(() => {
    setLoading(true)
    const unsub = subscribeTodayFeedings(dateKey, (data) => {
      setFeedings(data)
      setLoading(false)
    })
    return unsub
  }, [dateKey])

  useEffect(() => {
    function checkDate() {
      const current = todayKey()
      setDateKey(prev => prev !== current ? current : prev)
    }
    document.addEventListener('visibilitychange', checkDate)
    window.addEventListener('focus', checkDate)
    return () => {
      document.removeEventListener('visibilitychange', checkDate)
      window.removeEventListener('focus', checkDate)
    }
  }, [])

  const totalGrams = feedings.reduce((sum, f) => sum + (f.amountGrams || 0), 0)
  return { feedings, totalGrams, loading }
}
