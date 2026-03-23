import { todayKey } from '../../utils/dateHelpers'

export default function InsightsCard({ byDay, limit, onUpdateGoal }) {
  const today = todayKey()
  const daysWithData = byDay.filter((d) => d.totalGrams > 0)
  const avg = daysWithData.length > 0
    ? Math.round(daysWithData.reduce((s, d) => s + d.totalGrams, 0) / daysWithData.length)
    : 0
  const onTargetDays = byDay.filter((d) => d.totalGrams > 0 && d.totalGrams <= limit).length
  const todayData = byDay.find((d) => d.dateKey === today)
  const todayOk = todayData && todayData.totalGrams > 0 && todayData.totalGrams <= limit

  return (
    <div
      className="mx-4 rounded-[var(--radius-lg)] p-5 overflow-hidden relative"
      style={{ background: 'var(--color-secondary-container)' }}
    >
      {/* Decorative circle */}
      <div
        className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-30"
        style={{ background: 'var(--color-primary-container)' }}
      />

      <p className="text-xs font-semibold text-[var(--color-secondary)] uppercase tracking-wide mb-1">
        Přehled
      </p>
      <p className="font-display font-bold text-xl text-[var(--color-on-surface)] mb-4 relative">
        {todayOk ? 'Zdravý rytmus 🎉' : avg > limit ? 'Pozor na porce!' : 'Sleduj Kyubiho'}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/50 rounded-[var(--radius-md)] px-3 py-2.5">
          <p className="text-xs text-[var(--color-on-surface-variant)]">průměr/den</p>
          <p className="font-display font-bold text-lg text-[var(--color-on-surface)]">{avg}g</p>
        </div>
        <div className="bg-white/50 rounded-[var(--radius-md)] px-3 py-2.5">
          <p className="text-xs text-[var(--color-on-surface-variant)]">v limitu</p>
          <p className="font-display font-bold text-lg text-[var(--color-on-surface)]">{onTargetDays}/7 dní</p>
        </div>
      </div>

      <button
        onClick={onUpdateGoal}
        className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] relative"
      >
        <span className="material-symbols-outlined text-[18px]">tune</span>
        Upravit denní limit
      </button>
    </div>
  )
}
