/** Calendar-day helpers. All comparisons use local calendar days (not 24h windows). */

export function todayISO(): string {
  return toISODate(new Date())
}

export function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Whole calendar days between two ISO dates (b - a). */
export function diffInCalendarDays(aISO: string, bISO: string): number {
  const a = new Date(`${aISO}T00:00:00`)
  const b = new Date(`${bISO}T00:00:00`)
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.round((b.getTime() - a.getTime()) / msPerDay)
}

/** The Monday-to-Sunday week (as ISO dates) containing the given reference date. */
export function getWeekDates(referenceISO: string): string[] {
  const ref = new Date(`${referenceISO}T00:00:00`)
  const dayOfWeek = ref.getDay() // 0 = Sunday .. 6 = Saturday
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const monday = new Date(ref)
  monday.setDate(ref.getDate() + mondayOffset)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return toISODate(d)
  })
}

export function formatDisplayDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
