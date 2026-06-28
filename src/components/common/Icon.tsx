interface IconProps {
  name: string
  filled?: boolean
  className?: string
}

/** Thin wrapper around the Material Symbols Outlined font used throughout the Stitch design. */
export function Icon({ name, filled = false, className = '' }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
