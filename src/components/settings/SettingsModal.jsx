import { useState } from 'react'
import { updateSettings } from '../../lib/firestore'

export default function SettingsModal({ settings, onClose }) {
  const [limit, setLimit] = useState(String(settings.dailyLimitGrams))
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    const g = parseInt(limit, 10)
    if (isNaN(g) || g <= 0) return
    setSaving(true)
    try {
      await updateSettings({ dailyLimitGrams: g })
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-sm bg-[var(--color-surface)] rounded-t-[var(--radius-xl)] p-6 pb-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-[var(--color-outline-variant)] rounded-full mx-auto mb-6" />
        <h2 className="font-display font-bold text-xl text-[var(--color-on-surface)] mb-1">Nastavení</h2>
        <p className="text-sm text-[var(--color-on-surface-variant)] mb-6">Kyubi – {settings.catName}</p>

        <label className="block mb-5">
          <span className="text-sm font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide block mb-2">
            Denní limit
          </span>
          <div className="flex items-center gap-3 bg-[var(--color-surface-container)] rounded-[var(--radius-md)] px-4 py-3">
            <input
              type="number"
              inputMode="numeric"
              min="50"
              max="9999"
              autoFocus
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              className="flex-1 bg-transparent outline-none text-3xl font-display font-bold text-[var(--color-on-surface)] w-full"
            />
            <span className="text-2xl font-display font-bold text-[var(--color-on-surface-variant)]">g</span>
          </div>
        </label>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-[var(--radius-md)] bg-[var(--color-surface-container)] font-semibold text-[var(--color-on-surface-variant)]"
          >
            Zrušit
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !limit || parseInt(limit) <= 0}
            className="flex-1 py-3.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold disabled:opacity-40"
          >
            {saving ? 'Ukládám…' : 'Uložit'}
          </button>
        </div>
      </div>
    </div>
  )
}
