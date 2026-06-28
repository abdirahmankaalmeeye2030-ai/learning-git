import { TOTAL_DAYS } from '../constants'
import type { ChallengeState, DerivedProgress } from '../types'
import { diffInCalendarDays } from './dateUtils'

/** Longest run of consecutive calendar days found anywhere in the completion history. */
export function computeLongestRun(datesISO: string[]): number {
  if (datesISO.length === 0) return 0
  const unique = Array.from(new Set(datesISO)).sort()
  let longest = 1
  let run = 1
  for (let i = 1; i < unique.length; i++) {
    if (diffInCalendarDays(unique[i - 1], unique[i]) === 1) {
      run += 1
    } else {
      run = 1
    }
    longest = Math.max(longest, run)
  }
  return longest
}

/**
 * "Current" streak: consecutive calendar days ending at the most recent completion.
 * Treated as broken (0) once more than a day has passed since the last completion,
 * so the dashboard reflects an active habit rather than a stale historical run.
 */
export function computeCurrentStreak(datesISO: string[], referenceISO: string): number {
  if (datesISO.length === 0) return 0
  const unique = Array.from(new Set(datesISO)).sort()
  const mostRecent = unique[unique.length - 1]
  if (diffInCalendarDays(mostRecent, referenceISO) > 1) return 0

  let streak = 1
  for (let i = unique.length - 1; i > 0; i--) {
    if (diffInCalendarDays(unique[i - 1], unique[i]) === 1) {
      streak += 1
    } else {
      break
    }
  }
  return streak
}

export function computeDerived(state: ChallengeState, referenceISO: string): DerivedProgress {
  const daysCompleted = Object.keys(state.completedDays).length
  const isComplete = Boolean(state.completedDays[TOTAL_DAYS])
  const currentDay = Math.min(daysCompleted + 1, TOTAL_DAYS)
  const dates = Object.values(state.completedDays)

  return {
    currentDay,
    daysCompleted,
    remainingDays: Math.max(TOTAL_DAYS - daysCompleted, 0),
    progressPercent: Math.round((daysCompleted / TOTAL_DAYS) * 100),
    currentStreak: computeCurrentStreak(dates, referenceISO),
    isComplete,
  }
}
