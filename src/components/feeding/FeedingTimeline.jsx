import { formatTime } from '../../utils/dateHelpers'
import { formatGrams } from '../../utils/formatters'

export default function FeedingTimeline({ feedings, onDelete }) {
  if (feedings.length === 0) {
    return (
      <div className="px-4 py-8 flex flex-col items-center gap-2 text-center">
        <span className="material-symbols-outlined text-[48px] text-[var(--color-outline-variant)]">restaurant</span>
        <p className="text-sm text-[var(--color-on-surface-variant)]">Dnes ještě nic… Kyubi čeká!</p>
      </div>
    )
  }

  return (
    <div className="px-4">
      <p className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide mb-3 px-1">
        Dnešní krmení
      </p>
      <div className="flex flex-col gap-2">
        {[...feedings].reverse().map((f) => (
          <div
            key={f.id}
            className="flex items-center gap-3 bg-[var(--color-surface-container)] rounded-[var(--radius-md)] px-4 py-3"
          >
            <div className="w-9 h-9 rounded-full bg-[var(--color-secondary-container)] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px] text-[var(--color-secondary)]">
                restaurant
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-[var(--color-on-surface)] text-base leading-none">
                {formatGrams(f.amountGrams)}
              </p>
              {f.note && (
                <p className="text-xs text-[var(--color-on-surface-variant)] mt-0.5 truncate">{f.note}</p>
              )}
            </div>
            <span className="text-xs text-[var(--color-on-surface-variant)] shrink-0">
              {formatTime(f.fedAt)}
            </span>
            <button
              onClick={() => onDelete(f.id)}
              className="p-1 text-[var(--color-on-surface-variant)] opacity-40 active:opacity-100"
              aria-label="Smazat"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
