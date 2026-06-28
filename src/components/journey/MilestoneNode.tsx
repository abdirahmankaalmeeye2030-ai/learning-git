import { Icon } from '../common/Icon'

export type MilestoneStatus = 'completed' | 'current' | 'locked'

interface MilestoneNodeProps {
  day: number
  status: MilestoneStatus
  onActivate?: () => void
}

/** A single day marker on the journey timeline. Only the current day's node is interactive. */
export function MilestoneNode({ day, status, onActivate }: MilestoneNodeProps) {
  const isCurrent = status === 'current'
  const isCompleted = status === 'completed'
  const offsetClass = day % 2 === 0 ? 'translate-x-12' : '-translate-x-12'

  const stateClasses = isCompleted
    ? 'bg-primary-container/40 glow-emerald text-on-primary-container'
    : isCurrent
      ? 'bg-secondary-container/50 glow-gold-pulse text-secondary'
      : 'bg-surface-container border-2 border-outline-variant text-on-surface-variant opacity-40'

  return (
    <div className="flex items-center justify-center relative w-full">
      <button
        type="button"
        disabled={!isCurrent}
        onClick={isCurrent ? onActivate : undefined}
        aria-label={`Day ${day}${isCompleted ? ', completed' : isCurrent ? ', mark today complete' : ', locked'}`}
        className={`milestone-node w-16 h-16 rounded-full flex flex-col items-center justify-center gap-0.5 ${stateClasses} ${offsetClass} ${
          isCurrent ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        <span className="text-label-sm font-bold">{day}</span>
        {isCompleted && <Icon name="check_circle" filled className="text-[18px]" />}
        {isCurrent && <Icon name="auto_awesome" filled className="text-[20px]" />}
        {day % 10 === 0 && (
          <span className="absolute -right-24 whitespace-nowrap text-label-md text-secondary-fixed opacity-60">
            Level {day / 10}
          </span>
        )}
      </button>
    </div>
  )
}
