import { Icon } from '../common/Icon'

interface TopAppBarProps {
  title?: string
  streak: number
}

export function TopAppBar({ title = 'Challenge', streak }: TopAppBarProps) {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-surface/70 flex justify-between items-center px-container-margin py-stack-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden flex items-center justify-center bg-surface-container">
          <Icon name="person" className="text-primary" />
        </div>
        <span className="text-headline-md font-headline-md text-secondary">{title}</span>
      </div>
      <div className="flex items-center gap-2 px-3 py-1 bg-primary-container/20 rounded-full border border-primary/10">
        <Icon name="workspace_premium" filled className="text-secondary text-[20px]" />
        <span className="text-label-md font-label-md text-primary">{streak} Day Streak</span>
      </div>
    </header>
  )
}
