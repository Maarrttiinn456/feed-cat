import { useState, useEffect } from 'react'
import { subscribeWeeklyFeedings } from '../lib/firestore'
import { weekKeys, shortDayLabel } from '../utils/dateHelpers'

export function useWeeklyFeedings() {
  const [feedings, setFeedings] = useState([])
  const [loading, setLoading] = useState(true)

  const keys = weekKeys()

  useEffect(() => {
    const unsub = subscribeWeeklyFeedings(keys[0], (data) => {
      setFeedings(data)
      setLoading(false)
    })
    return unsub
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const byDay = keys.map((key) => ({
    dateKey: key,
    label: shortDayLabel(key),
    totalGrams: feedings.filter((f) => f.dateKey === key).reduce((s, f) => s + (f.amountGrams || 0), 0),
  }))

  return { byDay, loading }
}
