import { useEffect } from 'react'
import { Icon } from '../common/Icon'

interface CompletionBannerProps {
  day: number
  onDismiss: () => void
}

export function CompletionBanner({ day, onDismiss }: CompletionBannerProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 3500)
    return () => window.clearTimeout(timer)
  }, [onDismiss])

  return (
    <div
      role="status"
      className="animate-banner-in glass-card border-primary/30 rounded-xl px-5 py-4 flex items-center gap-3"
    >
      <Icon name="favorite" filled className="text-primary" />
      <p className="text-body-md font-body-md text-on-surface">
        Alhamdulillah! Day {day} completed.
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="ml-auto text-on-surface-variant hover:text-on-surface"
      >
        <Icon name="close" className="text-[18px]" />
      </button>
    </div>
  )
}
