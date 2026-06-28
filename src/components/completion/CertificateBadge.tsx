import { Icon } from '../common/Icon'

/** CSS/icon-built medal standing in for the design's bespoke artwork (kept dependency- and asset-free). */
export function CertificateBadge() {
  return (
    <div className="relative w-40 h-40 flex items-center justify-center" aria-hidden="true">
      <div className="absolute inset-0 bg-secondary/5 rounded-full animate-pulse" />
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-fixed via-secondary to-secondary-container shadow-[0_0_50px_8px_rgba(233,195,73,0.35)]" />
      <div className="absolute inset-8 rounded-full border-4 border-background/50 flex items-center justify-center bg-primary-container/80">
        <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_4px_rgba(149,211,186,0.6)]" />
      </div>
      <Icon name="military_tech" filled className="relative z-10 text-on-secondary-container text-[56px] drop-shadow-2xl" />
    </div>
  )
}
