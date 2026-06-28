import { useState } from 'react'
import { MOTIVATIONAL_MESSAGES, TOTAL_DAYS } from '../../constants'
import { GlassCard } from '../common/GlassCard'
import { Icon } from '../common/Icon'
import { ProgressRing } from './ProgressRing'

interface HeroProgressCardProps {
  currentDay: number
  progressPercent: number
  isComplete: boolean
  onComplete: () => void
}

export function HeroProgressCard({ currentDay, progressPercent, isComplete, onComplete }: HeroProgressCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const message = MOTIVATIONAL_MESSAGES[currentDay % MOTIVATIONAL_MESSAGES.length]

  function handleClick() {
    if (isComplete || isAnimating) return
    setIsAnimating(true)
    onComplete()
    window.setTimeout(() => setIsAnimating(false), 1100)
  }

  return (
    <section className="relative">
      <GlassCard className="p-8 gold-glow flex flex-col items-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#D4AF3705,transparent_70%)] pointer-events-none" />

        <div className="mb-6">
          <ProgressRing percent={progressPercent} />
        </div>

        {isComplete ? (
          <>
            <h1 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-2">
              Challenge Completed
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant mb-8 max-w-[280px]">
              All 90 days of devotion are sealed. May it be accepted.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-2">
              Day {currentDay} of {TOTAL_DAYS}
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant mb-8 max-w-[280px]">{message}</p>
          </>
        )}

        {!isComplete && (
          <button
            type="button"
            onClick={handleClick}
            disabled={isAnimating}
            aria-live="polite"
            className={`w-full py-4 px-6 rounded-full font-bold flex items-center justify-center gap-3 transition-all active:scale-[0.98] group ${
              isAnimating
                ? 'bg-secondary'
                : 'bg-primary hover:shadow-[0_0_15px_rgba(149,211,186,0.3)]'
            }`}
          >
            {isAnimating ? (
              <>
                <Icon name="celebration" className="animate-bounce text-on-secondary-fixed-variant" />
                <span className="text-on-secondary-fixed-variant">Alhamdulillah! Recorded.</span>
              </>
            ) : (
              <>
                <Icon name="check_circle" className="group-hover:scale-110 transition-transform" />
                <span className="text-on-secondary-fixed-variant">Mark Today's Recitation Complete</span>
              </>
            )}
          </button>
        )}
      </GlassCard>
    </section>
  )
}
