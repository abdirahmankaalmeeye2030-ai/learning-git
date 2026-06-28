import { ConfettiParticles } from '../components/celebration/ConfettiParticles'
import { GlassCard } from '../components/common/GlassCard'
import { Icon } from '../components/common/Icon'
import { MILESTONE_COPY } from '../constants'
import { useHashPath } from '../lib/useHashPath'
import { useChallenge } from '../state/ChallengeContext'

export function MilestoneCelebrationScreen() {
  const [path, navigate] = useHashPath()
  const { derived, acknowledgeAction, acknowledgeMilestone } = useChallenge()

  const day = Number(path.split('/')[2])
  const copy = MILESTONE_COPY[day] ?? MILESTONE_COPY[30]

  function handleContinue() {
    acknowledgeMilestone(day)
    acknowledgeAction()
    navigate('/')
  }

  function handleShare() {
    const text = `Alhamdulillah! I just reached Day ${day} of the 90 Days of Surah Al-Baqarah challenge.`
    if (navigator.share) {
      navigator.share({ text }).catch(() => undefined)
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => undefined)
    }
  }

  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-container-margin py-section-gap text-center">
      <ConfettiParticles />
      <div className="w-full max-w-lg space-y-stack-md">
        <div className="relative flex justify-center mb-12">
          <div className="absolute inset-0 bg-secondary/10 blur-[60px] rounded-full scale-150 animate-pulse" />
          <div className="relative animate-float">
            <div className="w-32 h-32 glass-card rounded-[32px] flex items-center justify-center border-secondary/20 gold-glow transform rotate-45">
              <Icon name="star" filled className="text-[64px] text-secondary transform -rotate-45" />
            </div>
            <div className="absolute top-0 -right-4 w-3 h-3 bg-secondary rounded-full animate-ping opacity-75" />
            <div className="absolute -bottom-2 -left-4 w-2 h-2 bg-primary rounded-full animate-bounce opacity-50" />
          </div>
        </div>

        <div className="space-y-stack-sm">
          <span className="font-label-md text-label-md text-secondary tracking-[0.2em] block">{copy.stage}</span>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight">
            {copy.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xs mx-auto pt-4">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-stack-md mt-12">
          <GlassCard rounded="xl" className="p-stack-md text-left border-white/5">
            <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">CURRENT STREAK</p>
            <h3 className="font-headline-md text-headline-md text-primary pt-1">{derived.currentStreak} Days</h3>
          </GlassCard>
          <GlassCard rounded="xl" className="p-stack-md text-left border-white/5">
            <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">REMAINING</p>
            <h3 className="font-headline-md text-headline-md text-on-surface pt-1">{derived.remainingDays} Days</h3>
          </GlassCard>
        </div>

        <div className="w-full h-40 mt-8 rounded-2xl overflow-hidden relative glass-card flex items-end justify-center" aria-hidden="true">
          <div className="w-24 h-40 rounded-t-full bg-gradient-to-t from-secondary/40 via-secondary/10 to-transparent blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="pt-10 flex flex-col gap-stack-md">
          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-4 px-8 bg-primary text-on-primary font-label-md text-label-md rounded-full shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            Continue Journey
            <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="w-full py-4 px-8 border-[1.5px] border-secondary text-secondary font-label-md text-label-md rounded-full hover:bg-secondary/5 transition-colors"
          >
            Share Milestone
          </button>
        </div>
      </div>
    </main>
  )
}
