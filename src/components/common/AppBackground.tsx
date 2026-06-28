type Variant = 'pattern' | 'celebration' | 'completion'

/** Fixed full-bleed texture/glow layer reused behind every screen, matching the Stitch backgrounds. */
export function AppBackground({ variant = 'pattern' }: { variant?: Variant }) {
  if (variant === 'celebration') {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[150px]" />
        <div className="absolute inset-0 islamic-pattern opacity-[0.04]" />
      </div>
    )
  }

  if (variant === 'completion') {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-1/4 -right-1/4 w-[80%] h-[80%] bg-primary-container/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[60%] h-[60%] bg-secondary-container/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 geometric-bg opacity-40" />
      </div>
    )
  }

  return <div className="fixed inset-0 z-0 islamic-pattern pointer-events-none" aria-hidden="true" />
}
