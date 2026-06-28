import { JourneyPath } from '../components/journey/JourneyPath'
import { useChallenge } from '../state/ChallengeContext'

export function JourneyScreen() {
  const { state, derived, completeToday } = useChallenge()

  return (
    <main className="relative z-10 pt-24 pb-32 min-h-screen">
      <section className="px-container-margin mb-section-gap text-center">
        <h1 className="text-display-lg font-display-lg text-on-surface mb-2">The Path of Qiyam</h1>
        <p className="text-body-md font-body-md text-on-surface-variant max-w-md mx-auto">
          Your 90-day spiritual ascent. Each circle represents a day of devotion and growth.
        </p>
      </section>
      <JourneyPath
        currentDay={derived.currentDay}
        completedDays={state.completedDays}
        onActivateCurrent={completeToday}
      />
    </main>
  )
}
