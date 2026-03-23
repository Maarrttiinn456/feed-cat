import { useState } from 'react'
import Header from './components/layout/Header'
import BottomNav from './components/layout/BottomNav'
import FeedingScreen from './screens/FeedingScreen'
import StatsScreen from './screens/StatsScreen'
import SettingsModal from './components/settings/SettingsModal'
import { useSettings } from './hooks/useSettings'

export default function App() {
  const [activeTab, setActiveTab] = useState('feeding')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { settings } = useSettings()

  return (
    <div className="min-h-dvh bg-[var(--color-background)] flex justify-center">
      <div className="w-full max-w-[600px] min-h-dvh flex flex-col">
        <Header catName={settings.catName} onOpenSettings={() => setSettingsOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'feeding' && <FeedingScreen />}
          {activeTab === 'stats' && <StatsScreen onOpenSettings={() => setSettingsOpen(true)} />}
        </main>

        <BottomNav activeTab={activeTab} onChange={setActiveTab} />

        {settingsOpen && (
          <SettingsModal settings={settings} onClose={() => setSettingsOpen(false)} />
        )}
      </div>
    </div>
  )
}
