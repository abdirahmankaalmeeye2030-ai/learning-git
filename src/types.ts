/** A completed day, keyed by day number (1-90), records the ISO date it was completed on. */
export type CompletionLog = Record<number, string>

export interface ChallengeState {
  version: number
  /** ISO date the challenge was started, set on first completion. */
  startDate: string | null
  /** ISO date the challenge was finished (day 90 completed). */
  completionDate: string | null
  completedDays: CompletionLog
  longestStreak: number
  /** Milestone days whose celebration screen has already been shown. */
  seenMilestones: number[]
  /** Set right after a completion so the UI can react once (banner, celebration routing). */
  lastAction: { day: number; isMilestone: boolean; isFinal: boolean } | null
}

export interface DerivedProgress {
  currentDay: number
  daysCompleted: number
  remainingDays: number
  progressPercent: number
  currentStreak: number
  isComplete: boolean
}
