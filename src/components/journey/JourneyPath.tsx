import { useEffect, useRef } from 'react'
import { TOTAL_DAYS } from '../../constants'
import type { CompletionLog } from '../../types'
import { MilestoneNode } from './MilestoneNode'

interface JourneyPathProps {
  currentDay: number
  completedDays: CompletionLog
  onActivateCurrent: () => void
}

export function JourneyPath({ currentDay, completedDays, onActivateCurrent }: JourneyPathProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = containerRef.current?.querySelector('.glow-gold-pulse')
    node?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [])

  return (
    <div className="relative max-w-lg mx-auto px-container-margin" ref={containerRef}>
      <div className="journey-path-line" />
      <div className="space-y-12">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((day) => {
          const status = completedDays[day] ? 'completed' : day === currentDay ? 'current' : 'locked'
          return <MilestoneNode key={day} day={day} status={status} onActivate={onActivateCurrent} />
        })}
      </div>
    </div>
  )
}
