export default function Header({ catName, onOpenSettings }) {
  return (
    <header className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[var(--color-primary-container)] flex items-center justify-center text-xl select-none">
          🦊
        </div>
        <div>
          <p className="text-xs text-[var(--color-on-surface-variant)] font-medium uppercase tracking-wide leading-none mb-0.5">Krmení</p>
          <h1 className="font-display font-bold text-lg text-[var(--color-on-surface)] leading-none">{catName}</h1>
        </div>
      </div>
      <button
        onClick={onOpenSettings}
        className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] transition-colors"
        aria-label="Nastavení"
      >
        <span className="material-symbols-outlined text-[22px]">settings</span>
      </button>
    </header>
  )
}
