export default function BottomNav({ activeTab, onChange }) {
  const tabs = [
    { id: 'feeding', label: 'Krmení', icon: 'restaurant' },
    { id: 'stats', label: 'Statistiky', icon: 'bar_chart' },
  ]

  return (
    <nav className="flex border-t border-[var(--color-outline-variant)] bg-[var(--color-surface)]">
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors"
          >
            <span
              className={`material-symbols-outlined text-[24px] transition-colors ${active ? 'filled text-[var(--color-primary)]' : 'text-[var(--color-on-surface-variant)]'}`}
              style={active ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : {}}
            >
              {tab.icon}
            </span>
            <span className={`text-[11px] font-medium leading-none ${active ? 'text-[var(--color-primary)]' : 'text-[var(--color-on-surface-variant)]'}`}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
