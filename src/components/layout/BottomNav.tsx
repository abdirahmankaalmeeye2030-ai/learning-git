import { useHashPath } from '../../lib/useHashPath'
import { Icon } from '../common/Icon'

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: 'home' },
  { path: '/journey', label: 'Journey', icon: 'auto_stories' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
] as const

export function BottomNav() {
  const [path, navigate] = useHashPath()

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-surface/70 backdrop-blur-xl">
      {NAV_ITEMS.map((item) => {
        const isActive = path === item.path
        return (
          <button
            key={item.path}
            type="button"
            onClick={() => navigate(item.path)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center rounded-full px-6 py-1 transition-all active:scale-95 ${
              isActive ? 'bg-primary-container/30 text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Icon name={item.icon} filled={isActive} />
            <span className={`text-label-sm font-label-sm ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
