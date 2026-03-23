import WeeklyBarChart from '../components/stats/WeeklyBarChart'
import WeightCard from '../components/stats/WeightCard'
import InsightsCard from '../components/stats/InsightsCard'
import { useWeeklyFeedings } from '../hooks/useWeeklyFeedings'
import { useWeightLog } from '../hooks/useWeightLog'
import { useSettings } from '../hooks/useSettings'

export default function StatsScreen({ onOpenSettings }) {
  const { byDay, loading: chartLoading } = useWeeklyFeedings()
  const { weights, loading: weightLoading } = useWeightLog()
  const { settings, loading: settingsLoading } = useSettings()

  const loading = chartLoading || weightLoading || settingsLoading

  return (
    <div className="flex flex-col gap-5 pb-4">
      {loading ? (
        <div className="flex justify-center py-16">
          <span className="material-symbols-outlined animate-spin text-[var(--color-primary-container)]">progress_activity</span>
        </div>
      ) : (
        <>
          <div className="px-5 pt-2">
            <p className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide">Insights</p>
            <h2 className="font-display font-bold text-2xl text-[var(--color-on-surface)]">Zdraví &amp; Krmení</h2>
          </div>
          <WeeklyBarChart byDay={byDay} limit={settings.dailyLimitGrams} />
          <WeightCard weights={weights} />
          <InsightsCard byDay={byDay} limit={settings.dailyLimitGrams} onUpdateGoal={onOpenSettings} />
        </>
      )}
    </div>
  )
}
