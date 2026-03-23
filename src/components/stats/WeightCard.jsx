import { useState } from 'react'
import { addWeight } from '../../lib/firestore'
import { formatTime } from '../../utils/dateHelpers'

export default function WeightCard({ weights }) {
  const [inputVal, setInputVal] = useState('')
  const [saving, setSaving] = useState(false)
  const latest = weights[0]

  async function handleAdd() {
    const kg = parseFloat(inputVal.replace(',', '.'))
    if (isNaN(kg) || kg <= 0) return
    setSaving(true)
    try {
      await addWeight(kg)
      setInputVal('')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-4 bg-[var(--color-surface-container)] rounded-[var(--radius-lg)] p-4">
      <p className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide mb-3">
        Váha Kyubiho
      </p>

      {latest ? (
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1">
            <p className="font-display font-bold text-4xl text-[var(--color-on-surface)]">{latest.weightKg} kg</p>
            <p className="text-xs text-[var(--color-on-surface-variant)] mt-0.5">
              {formatTime(latest.measuredAt) || latest.dateKey}
            </p>
          </div>
          <span className="material-symbols-outlined text-[40px] text-[var(--color-primary-container)]">monitor_weight</span>
        </div>
      ) : (
        <p className="text-sm text-[var(--color-on-surface-variant)] mb-4">Žádný záznam váhy</p>
      )}

      {/* Add weight */}
      <div className="flex gap-2">
        <div className="flex-1 flex items-center bg-[var(--color-surface)] rounded-[var(--radius-md)] px-3 py-2.5 gap-2">
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            min="0.5"
            max="30"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="4.5"
            className="flex-1 bg-transparent outline-none font-display font-bold text-xl text-[var(--color-on-surface)] w-full"
          />
          <span className="text-sm font-semibold text-[var(--color-on-surface-variant)]">kg</span>
        </div>
        <button
          onClick={handleAdd}
          disabled={saving || !inputVal}
          className="px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold text-sm disabled:opacity-40 transition-opacity"
        >
          {saving ? '…' : 'Uložit'}
        </button>
      </div>

      {/* History */}
      {weights.length > 1 && (
        <div className="mt-4 flex flex-col gap-1.5">
          {weights.slice(1, 5).map((w) => (
            <div key={w.id} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full border-2 border-[var(--color-outline-variant)] shrink-0" />
              <span className="text-sm text-[var(--color-on-surface-variant)] flex-1">{w.dateKey}</span>
              <span className="text-sm font-semibold text-[var(--color-on-surface)]">{w.weightKg} kg</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
