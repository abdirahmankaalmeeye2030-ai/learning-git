import type { HTMLAttributes, ReactNode } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  rounded?: 'xl' | '2xl' | '3xl'
}

const ROUNDED_MAP = {
  xl: 'rounded-xl',
  '2xl': 'rounded-[24px]',
  '3xl': 'rounded-[32px]',
}

export function GlassCard({ children, rounded = '2xl', className = '', ...rest }: GlassCardProps) {
  return (
    <div className={`glass-card ${ROUNDED_MAP[rounded]} ${className}`} {...rest}>
      {children}
    </div>
  )
}
