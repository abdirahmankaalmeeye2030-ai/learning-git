import { useState } from 'react'
import { GlassCard } from '../components/common/GlassCard'
import { Icon } from '../components/common/Icon'
import { useInstallPrompt, isIOS } from '../hooks/useInstallPrompt'
import { useHashPath } from '../lib/useHashPath'
import { useChallenge } from '../state/ChallengeContext'

function RoadmapRow({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center justify-between py-3 opacity-60">
      <div className="flex items-center gap-3">
        <Icon name={icon} className="text-on-surface-variant" />
        <span className="text-body-md font-body-md text-on-surface">{label}</span>
      </div>
      <span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-1 rounded">
        Coming soon
      </span>
    </div>
  )
}

export function SettingsScreen() {
  const { resetProgress } = useChallenge()
  const [, navigate] = useHashPath()
  const { canInstall, isInstalled, promptInstall } = useInstallPrompt()
  const [confirmingReset, setConfirmingReset] = useState(false)

  function handleConfirmReset() {
    resetProgress()
    setConfirmingReset(false)
    navigate('/')
  }

  return (
    <main className="relative z-10 pt-24 pb-32 px-container-margin max-w-lg mx-auto space-y-section-gap">
      <section>
        <h1 className="text-headline-md font-headline-md text-on-surface mb-4">Settings</h1>
      </section>

      <section>
        <h2 className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider mb-3">
          Install App
        </h2>
        <GlassCard className="p-5">
          {isInstalled ? (
            <p className="text-body-md font-body-md text-on-surface flex items-center gap-2">
              <Icon name="check_circle" filled className="text-primary" />
              Installed — available offline from your home screen.
            </p>
          ) : canInstall ? (
            <div className="flex items-center justify-between gap-4">
              <p className="text-body-md font-body-md text-on-surface-variant">
                Add this app to your home screen for one-tap, offline access.
              </p>
              <button
                type="button"
                onClick={promptInstall}
                className="shrink-0 px-4 py-2 bg-primary text-on-primary rounded-full font-label-md text-label-md active:scale-95 transition-all"
              >
                Install
              </button>
            </div>
          ) : isIOS() ? (
            <p className="text-body-md font-body-md text-on-surface-variant">
              On iPhone/iPad: tap the Share icon in Safari, then "Add to Home Screen".
            </p>
          ) : (
            <p className="text-body-md font-body-md text-on-surface-variant">
              Use your browser's menu and choose "Install App" or "Add to Home Screen".
            </p>
          )}
        </GlassCard>
      </section>

      <section>
        <h2 className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider mb-3">
          Progress
        </h2>
        <GlassCard className="p-5">
          {confirmingReset ? (
            <div className="space-y-4">
              <p className="text-body-md font-body-md text-on-surface">
                Reset all progress? This permanently erases your completed days and cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="flex-1 py-3 rounded-full border border-outline-variant text-on-surface-variant font-label-md text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="flex-1 py-3 rounded-full bg-error text-on-error font-label-md text-label-md"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="w-full flex items-center justify-between text-left"
            >
              <span className="text-body-md font-body-md text-on-surface">Reset Progress</span>
              <Icon name="restart_alt" className="text-error" />
            </button>
          )}
        </GlassCard>
      </section>

      <section>
        <h2 className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider mb-3">
          Coming Soon
        </h2>
        <GlassCard className="p-5 divide-y divide-outline-variant/20">
          <RoadmapRow icon="cloud_sync" label="Account & cloud sync" />
          <RoadmapRow icon="notifications" label="Daily reminders" />
        </GlassCard>
      </section>

      <footer className="text-center pt-4">
        <p className="text-label-sm font-label-sm text-on-surface-variant">90 Days of Surah Al-Baqarah</p>
        <p className="text-label-sm font-label-sm text-on-surface-variant opacity-60">Progress is stored only on this device.</p>
      </footer>
    </main>
  )
}
