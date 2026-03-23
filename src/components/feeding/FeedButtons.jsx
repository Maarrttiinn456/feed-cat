import { useState } from 'react'
import CustomAmountModal from './CustomAmountModal'

const PRESETS = [30, 40, 50, 70, 100, 150]

export default function FeedButtons({ onFeed, loading }) {
  const [showCustom, setShowCustom] = useState(false)

  return (
    <>
      <div className="px-4">
        <p className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide mb-3 px-1">
          Přidat krmení
        </p>
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.map((g) => (
            <button
              key={g}
              disabled={loading}
              onClick={() => onFeed(g)}
              className="bg-[var(--color-surface-container)] hover:bg-[var(--color-secondary-container)] active:scale-95 transition-all rounded-[var(--radius-md)] py-4 font-display font-bold text-[var(--color-on-surface)] text-base disabled:opacity-40"
            >
              {g}g
            </button>
          ))}
          <button
            disabled={loading}
            onClick={() => setShowCustom(true)}
            className="col-span-3 bg-[var(--color-primary)] hover:opacity-90 active:scale-[0.98] transition-all rounded-[var(--radius-md)] py-3.5 font-display font-bold text-[var(--color-on-primary)] text-base flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-[20px]">edit</span>
            Vlastní množství
          </button>
        </div>
      </div>

      {showCustom && (
        <CustomAmountModal
          onConfirm={(g) => { onFeed(g); setShowCustom(false) }}
          onClose={() => setShowCustom(false)}
        />
      )}
    </>
  )
}
