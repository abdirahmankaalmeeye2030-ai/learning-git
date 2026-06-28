export const TOTAL_DAYS = 90

/** Days that trigger the full-screen celebration overlay. Day 90 routes to the Completion screen instead. */
export const MILESTONE_DAYS = [10, 30, 60, 90] as const

export const STORAGE_KEY = 'al-baqarah-90/challenge-state'
export const STORAGE_VERSION = 1

export interface MilestoneCopy {
  stage: string
  title: string
  description: string
}

export const MILESTONE_COPY: Record<number, MilestoneCopy> = {
  10: {
    stage: 'TEN DAYS IN',
    title: 'Milestone Achieved!',
    description: 'Ten days of steady devotion. A firm foundation has been laid for the journey ahead.',
  },
  30: {
    stage: 'STAGE ONE COMPLETE',
    title: 'Milestone Achieved!',
    description: 'One month of devotion completed. Your spirit has grown in stillness and discipline.',
  },
  60: {
    stage: 'TWO-THIRDS JOURNEY',
    title: 'Milestone Achieved!',
    description: 'Two months of unwavering commitment. The final stretch of Al-Baqarah now lies ahead.',
  },
}

export const MOTIVATIONAL_MESSAGES = [
  'Your spiritual evolution is unfolding. Stay firm in your devotion.',
  'Every verse recited is a seed planted for the eternal garden.',
  'Consistency is the beloved deed in the sight of Allah.',
  'Stillness and discipline are shaping your heart, day by day.',
  'The path of Qiyam is long, but your steps are steady.',
]
