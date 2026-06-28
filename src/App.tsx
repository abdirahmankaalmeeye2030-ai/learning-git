import { useEffect } from 'react'
import { AppBackground } from './components/common/AppBackground'
import { BottomNav } from './components/layout/BottomNav'
import { TopAppBar } from './components/layout/TopAppBar'
import { useHashPath } from './lib/useHashPath'
import { ChallengeProvider, useChallenge } from './state/ChallengeContext'
import { ChallengeCompletionScreen } from './screens/ChallengeCompletionScreen'
import { HomeScreen } from './screens/HomeScreen'
import { JourneyScreen } from './screens/JourneyScreen'
import { MilestoneCelebrationScreen } from './screens/MilestoneCelebrationScreen'
import { SettingsScreen } from './screens/SettingsScreen'

function renderScreen(path: string) {
  if (path === '/journey') return <JourneyScreen />
  if (path === '/settings') return <SettingsScreen />
  if (path === '/complete') return <ChallengeCompletionScreen />
  if (path.startsWith('/celebrate/')) return <MilestoneCelebrationScreen />
  return <HomeScreen />
}

function AppShell() {
  const [path, navigate] = useHashPath()
  const { state, derived } = useChallenge()

  // A fresh completion routes the user straight to the relevant full-screen celebration,
  // and survives a refresh since it's driven by persisted state rather than local UI state.
  useEffect(() => {
    const { lastAction } = state
    if (!lastAction) return

    if (lastAction.isFinal && path !== '/complete') {
      navigate('/complete')
    } else if (lastAction.isMilestone && !lastAction.isFinal) {
      const target = `/celebrate/${lastAction.day}`
      if (path !== target) navigate(target)
    }
  }, [state.lastAction, path, navigate])

  const isOverlay = path.startsWith('/celebrate/')
  const backgroundVariant = isOverlay ? 'celebration' : path === '/complete' ? 'completion' : 'pattern'

  return (
    <div className="min-h-screen font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container">
      <AppBackground variant={backgroundVariant} />
      {!isOverlay && <TopAppBar streak={derived.currentStreak} />}
      {renderScreen(path)}
      {!isOverlay && <BottomNav />}
    </div>
  )
}

export default function App() {
  return (
    <ChallengeProvider>
      <AppShell />
    </ChallengeProvider>
  )
}
