import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { MILESTONE_DAYS, TOTAL_DAYS } from '../constants'
import { computeDerived, computeLongestRun } from '../lib/challengeLogic'
import { todayISO } from '../lib/dateUtils'
import { createDefaultState, loadState, saveState, clearState } from '../lib/storage'
import type { ChallengeState, DerivedProgress } from '../types'

type Action =
  | { type: 'COMPLETE_DAY'; day: number; dateISO: string }
  | { type: 'ACK_ACTION' }
  | { type: 'ACK_MILESTONE'; day: number }
  | { type: 'RESET' }

function reducer(state: ChallengeState, action: Action): ChallengeState {
  switch (action.type) {
    case 'COMPLETE_DAY': {
      const { day, dateISO } = action
      if (state.completedDays[day]) return state // idempotent: ignore duplicate completions

      const completedDays = { ...state.completedDays, [day]: dateISO }
      const longestStreak = Math.max(state.longestStreak, computeLongestRun(Object.values(completedDays)))
      const isFinal = day === TOTAL_DAYS
      const isMilestone = (MILESTONE_DAYS as readonly number[]).includes(day)

      return {
        ...state,
        startDate: state.startDate ?? dateISO,
        completionDate: isFinal ? dateISO : state.completionDate,
        completedDays,
        longestStreak,
        lastAction: { day, isMilestone, isFinal },
      }
    }
    case 'ACK_ACTION':
      return { ...state, lastAction: null }
    case 'ACK_MILESTONE':
      return state.seenMilestones.includes(action.day)
        ? state
        : { ...state, seenMilestones: [...state.seenMilestones, action.day] }
    case 'RESET':
      return createDefaultState()
    default:
      return state
  }
}

interface ChallengeContextValue {
  state: ChallengeState
  derived: DerivedProgress
  completeToday: () => void
  acknowledgeAction: () => void
  acknowledgeMilestone: (day: number) => void
  resetProgress: () => void
}

const ChallengeContext = createContext<ChallengeContextValue | null>(null)

export function ChallengeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined as never, loadState)
  const [today, setToday] = useState(todayISO())

  useEffect(() => {
    saveState(state)
  }, [state])

  // Keeps "today" fresh if the installed app is left open across midnight.
  useEffect(() => {
    const refresh = () => setToday(todayISO())
    const interval = setInterval(refresh, 5 * 60 * 1000)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  const derived = useMemo(() => computeDerived(state, today), [state, today])

  const completeToday = useCallback(() => {
    if (derived.isComplete) return
    if (state.completedDays[derived.currentDay]) return
    dispatch({ type: 'COMPLETE_DAY', day: derived.currentDay, dateISO: todayISO() })
  }, [derived.isComplete, derived.currentDay, state.completedDays])

  const acknowledgeAction = useCallback(() => dispatch({ type: 'ACK_ACTION' }), [])
  const acknowledgeMilestone = useCallback((day: number) => dispatch({ type: 'ACK_MILESTONE', day }), [])
  const resetProgress = useCallback(() => {
    clearState()
    dispatch({ type: 'RESET' })
  }, [])

  const value = useMemo<ChallengeContextValue>(
    () => ({ state, derived, completeToday, acknowledgeAction, acknowledgeMilestone, resetProgress }),
    [state, derived, completeToday, acknowledgeAction, acknowledgeMilestone, resetProgress],
  )

  return <ChallengeContext.Provider value={value}>{children}</ChallengeContext.Provider>
}

export function useChallenge(): ChallengeContextValue {
  const ctx = useContext(ChallengeContext)
  if (!ctx) throw new Error('useChallenge must be used within a ChallengeProvider')
  return ctx
}
