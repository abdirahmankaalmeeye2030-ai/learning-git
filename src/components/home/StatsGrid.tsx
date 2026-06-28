import { MILESTONE_DAYS } from '../../constants'
import { GlassCard } from '../common/GlassCard'
import { Icon } from '../common/Icon'

interface StatsGridProps {
  currentStreak: number
  daysCompleted: number
}

export function StatsGrid({ currentStreak, daysCompleted }: StatsGridProps) {
  const milestonesEarned = MILESTONE_DAYS.filter((day) => daysCompleted >= day).length

  return (
    <section className="grid grid-cols-2 gap-4">
      <GlassCard className="p-5 flex flex-col justify-between">
        <Icon name="bolt" className="text-secondary mb-4" />
        <div>
          <h3 className="text-label-md font-label-md text-on-surface-variant">Current Streak</h3>
          <p className="text-headline-md font-headline-md text-secondary">{currentStreak} Days</p>
        </div>
      </GlassCard>
      <GlassCard className="p-5 flex flex-col justify-between border-secondary/20 bg-secondary/5">
        <Icon name="star" className="text-primary mb-4" />
        <div>
          <h3 className="text-label-md font-label-md text-on-surface-variant">Milestones</h3>
          <p className="text-headline-md font-headline-md text-primary">{milestonesEarned} Earned</p>
        </div>
      </GlassCard>
    </section>
  )
}
