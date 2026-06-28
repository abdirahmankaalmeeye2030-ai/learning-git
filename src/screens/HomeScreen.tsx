import { CompletionBanner } from '../components/home/CompletionBanner'
import { HeroProgressCard } from '../components/home/HeroProgressCard'
import { StatsGrid } from '../components/home/StatsGrid'
import { WeeklyRhythm } from '../components/home/WeeklyRhythm'
import { useChallenge } from '../state/ChallengeContext'
import { todayISO } from '../lib/dateUtils'

export function HomeScreen() {
  const { state, derived, completeToday, acknowledgeAction } = useChallenge()
  const { lastAction } = state

  // Milestone/final completions are routed to their own full-screen takeovers by App,
  // so the inline banner only ever needs to handle an ordinary day.
  const showBanner = Boolean(lastAction && !lastAction.isMilestone && !lastAction.isFinal)

  return (
    <main className="relative z-10 pt-24 pb-32 px-container-margin max-w-2xl mx-auto space-y-section-gap">
      {showBanner && lastAction && <CompletionBanner day={lastAction.day} onDismiss={acknowledgeAction} />}

      <HeroProgressCard
        currentDay={derived.currentDay}
        progressPercent={derived.progressPercent}
        isComplete={derived.isComplete}
        onComplete={completeToday}
      />

      <StatsGrid currentStreak={derived.currentStreak} daysCompleted={derived.daysCompleted} />

      <WeeklyRhythm completedDays={state.completedDays} today={todayISO()} />
    </main>
  )
}
