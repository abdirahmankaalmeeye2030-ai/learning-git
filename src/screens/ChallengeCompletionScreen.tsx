import { useEffect } from 'react'
import { CertificateCard } from '../components/completion/CertificateCard'
import { GlassCard } from '../components/common/GlassCard'
import { Icon } from '../components/common/Icon'
import { useHashPath } from '../lib/useHashPath'
import { useChallenge } from '../state/ChallengeContext'

export function ChallengeCompletionScreen() {
  const { state, derived, acknowledgeAction } = useChallenge()
  const [, navigate] = useHashPath()

  // Clears lastAction once the celebration has been shown, so the user isn't
  // bounced back here by App's redirect effect when they navigate elsewhere.
  useEffect(() => {
    if (state.lastAction?.isFinal) acknowledgeAction()
  }, [state.lastAction, acknowledgeAction])

  const startDate = state.startDate ?? state.completionDate ?? new Date().toISOString()
  const endDate = state.completionDate ?? new Date().toISOString()

  function handleShare() {
    const text = `Alhamdulillah! I just completed the 90 Days of Surah Al-Baqarah challenge.`
    if (navigator.share) {
      navigator.share({ text }).catch(() => undefined)
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => undefined)
    }
  }

  function handleDownload() {
    window.print()
  }

  return (
    <main className="relative z-10 pt-24 pb-32 px-container-margin max-w-lg mx-auto">
      <div className="text-center mb-section-gap">
        <div className="inline-flex items-center justify-center p-4 mb-stack-md rounded-full bg-primary-container/20 border border-primary/30 emerald-glow">
          <Icon name="verified" filled className="text-primary text-[48px]" />
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-secondary mb-2">
          Challenge Completed
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant italic">
          "A journey through Surah Al-Baqarah, now etched in eternity."
        </p>
      </div>

      <CertificateCard startDate={startDate} endDate={endDate} />

      <div className="mt-section-gap flex flex-col gap-stack-md print:hidden">
        <button
          type="button"
          onClick={handleShare}
          className="w-full bg-primary text-on-primary font-label-md py-4 rounded-full flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(149,211,186,0.4)] transition-all active:scale-95"
        >
          <Icon name="share" />
          Share Milestone
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="w-full border-[1.5px] border-secondary text-secondary font-label-md py-4 rounded-full flex items-center justify-center gap-2 hover:bg-secondary/5 transition-all active:scale-95"
        >
          <Icon name="download" />
          Download PDF Certificate
        </button>
        <button
          type="button"
          onClick={() => navigate('/journey')}
          className="w-full text-on-surface-variant font-label-md py-4 hover:text-on-surface transition-colors"
        >
          Return to Journey Map
        </button>
      </div>

      <div className="mt-section-gap grid grid-cols-2 gap-4">
        <GlassCard rounded="xl" className="p-4 flex flex-col items-center">
          <span className="text-display-lg font-display-lg text-primary leading-none mb-1">
            {derived.daysCompleted}
          </span>
          <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">
            Days Perfect
          </span>
        </GlassCard>
        <GlassCard rounded="xl" className="p-4 flex flex-col items-center">
          <span className="text-display-lg font-display-lg text-secondary leading-none mb-1">
            {state.longestStreak}
          </span>
          <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">
            Longest Streak
          </span>
        </GlassCard>
      </div>
    </main>
  )
}
