import { useState } from 'react'

export default function CustomAmountModal({ onConfirm, onClose }) {
  const [value, setValue] = useState('')

  function handleConfirm() {
    const g = parseInt(value, 10)
    if (!isNaN(g) && g > 0) onConfirm(g)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-sm bg-[var(--color-surface)] rounded-t-[var(--radius-xl)] p-6 pb-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-[var(--color-outline-variant)] rounded-full mx-auto mb-6" />
        <h2 className="font-display font-bold text-xl text-[var(--color-on-surface)] mb-1">Vlastní množství</h2>
        <p className="text-sm text-[var(--color-on-surface-variant)] mb-5">Zadej kolik gramů jsi dal Kyubimu</p>

        <div className="flex items-center gap-3 bg-[var(--color-surface-container)] rounded-[var(--radius-md)] px-4 py-3 mb-5">
          <input
            type="number"
            inputMode="numeric"
            min="1"
            max="9999"
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
            placeholder="0"
            className="flex-1 bg-transparent outline-none text-3xl font-display font-bold text-[var(--color-on-surface)] w-full"
          />
          <span className="text-2xl font-display font-bold text-[var(--color-on-surface-variant)]">g</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-[var(--radius-md)] bg-[var(--color-surface-container)] font-semibold text-[var(--color-on-surface-variant)]"
          >
            Zrušit
          </button>
          <button
            onClick={handleConfirm}
            disabled={!value || parseInt(value) <= 0}
            className="flex-1 py-3.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold disabled:opacity-40"
          >
            Přidat
          </button>
        </div>
      </div>
    </div>
  )
}
