import { GlassCard } from '../common/GlassCard'
import { Icon } from '../common/Icon'
import { formatDisplayDate } from '../../lib/dateUtils'
import { CertificateBadge } from './CertificateBadge'

interface CertificateCardProps {
  startDate: string
  endDate: string
}

export function CertificateCard({ startDate, endDate }: CertificateCardProps) {
  return (
    <GlassCard rounded="2xl" className="overflow-hidden gold-glow border-secondary/20 relative" id="certificate">
      <div className="absolute top-0 left-0 w-full h-1 gold-shimmer" />
      <div className="p-8 text-center flex flex-col items-center">
        <div className="mb-8">
          <CertificateBadge />
        </div>
        <div className="space-y-4 w-full">
          <div className="uppercase tracking-[0.2em] text-label-sm font-label-sm text-secondary/70">
            Completion Certificate
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">The 90-Day Al-Baqarah Journey</h2>
          <div className="w-full h-[1px] bg-outline-variant/30 my-6" />
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <div className="text-label-sm font-label-sm text-on-surface-variant">START DATE</div>
              <div className="text-body-md font-semibold text-on-surface">{formatDisplayDate(startDate)}</div>
            </div>
            <div className="text-right">
              <div className="text-label-sm font-label-sm text-on-surface-variant">END DATE</div>
              <div className="text-body-md font-semibold text-on-surface">{formatDisplayDate(endDate)}</div>
            </div>
          </div>
          <div className="pt-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
              <Icon name="military_tech" className="text-primary text-[20px]" />
              <span className="text-label-md font-label-md text-primary">Master of Discipline</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
        <svg className="w-full h-full fill-secondary" viewBox="0 0 100 100">
          <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" />
        </svg>
      </div>
    </GlassCard>
  )
}
