import { getWeekDates } from '../../lib/dateUtils'
import { GlassCard } from '../common/GlassCard'
import { Icon } from '../common/Icon'
import type { CompletionLog } from '../../types'

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

interface WeeklyRhythmProps {
  completedDays: CompletionLog
  today: string
}

export function WeeklyRhythm({ completedDays, today }: WeeklyRhythmProps) {
  const weekDates = getWeekDates(today)
  const completedDateSet = new Set(Object.values(completedDays))

  return (
    <GlassCard className="p-6">
      <h2 className="text-label-md font-label-md text-on-surface-variant mb-6 uppercase tracking-wider">
        Weekly Rhythm
      </h2>
      <div className="flex justify-between items-center">
        {weekDates.map((date, i) => {
          const isToday = date === today
          const isCompleted = completedDateSet.has(date)
          const dayNumber = Number(date.slice(-2))

          return (
            <div key={date} className="flex flex-col items-center gap-2">
              <span className="text-label-sm font-label-sm text-on-surface-variant">{WEEKDAY_LABELS[i]}</span>
              {isToday ? (
                <div className="w-10 h-10 rounded-full border-2 border-primary ring-4 ring-primary/10 flex items-center justify-center bg-surface">
                  <span className="text-label-md font-bold text-primary">{dayNumber}</span>
                </div>
              ) : isCompleted ? (
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <Icon name="check" className="text-primary text-[18px]" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center" />
              )}
            </div>
          )
        })}
      </div>
    </GlassCard>
  )
}
