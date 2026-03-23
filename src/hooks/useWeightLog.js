import { useState, useEffect } from 'react'
import { subscribeWeights } from '../lib/firestore'

export function useWeightLog() {
  const [weights, setWeights] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = subscribeWeights((data) => {
      setWeights(data)
      setLoading(false)
    })
    return unsub
  }, [])

  return { weights, loading }
}
