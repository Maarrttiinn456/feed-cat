import { useState } from 'react'
import GaugeMeter from '../components/feeding/GaugeMeter'
import FeedButtons from '../components/feeding/FeedButtons'
import FeedingTimeline from '../components/feeding/FeedingTimeline'
import { useTodayFeedings } from '../hooks/useTodayFeedings'
import { useSettings } from '../hooks/useSettings'
import { addFeeding, deleteFeeding } from '../lib/firestore'

export default function FeedingScreen() {
  const { feedings, totalGrams, loading: feedLoading } = useTodayFeedings()
  const { settings, loading: settingsLoading } = useSettings()
  const [adding, setAdding] = useState(false)

  async function handleFeed(grams) {
    setAdding(true)
    try {
      await addFeeding(grams)
    } finally {
      setAdding(false)
    }
  }

  const loading = feedLoading || settingsLoading

  return (
    <div className="flex flex-col gap-5 pb-4">
      {loading ? (
        <div className="flex justify-center py-16">
          <span className="material-symbols-outlined animate-spin text-[var(--color-primary-container)]">progress_activity</span>
        </div>
      ) : (
        <>
          <GaugeMeter eaten={totalGrams} limit={settings.dailyLimitGrams} />
          <FeedButtons onFeed={handleFeed} loading={adding} />
          <FeedingTimeline feedings={feedings} onDelete={deleteFeeding} />
        </>
      )}
    </div>
  )
}
