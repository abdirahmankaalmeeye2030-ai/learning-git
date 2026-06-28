import { STORAGE_KEY, STORAGE_VERSION } from '../constants'
import type { ChallengeState } from '../types'

export function createDefaultState(): ChallengeState {
  return {
    version: STORAGE_VERSION,
    startDate: null,
    completionDate: null,
    completedDays: {},
    longestStreak: 0,
    seenMilestones: [],
    lastAction: null,
  }
}

/** Reads persisted progress, falling back to a fresh state if storage is empty, corrupt, or from an unknown schema version. */
export function loadState(): ChallengeState {
  if (typeof localStorage === 'undefined') return createDefaultState()

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()

    const parsed = JSON.parse(raw) as Partial<ChallengeState>
    if (parsed.version !== STORAGE_VERSION || typeof parsed.completedDays !== 'object') {
      return createDefaultState()
    }

    return {
      ...createDefaultState(),
      ...parsed,
      completedDays: parsed.completedDays ?? {},
      seenMilestones: parsed.seenMilestones ?? [],
    }
  } catch {
    return createDefaultState()
  }
}

export function saveState(state: ChallengeState): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can fail in private browsing / quota-exceeded scenarios; progress simply
    // won't persist for that session rather than crashing the app.
  }
}

export function clearState(): void {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
