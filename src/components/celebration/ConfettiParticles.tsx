import { useMemo } from 'react'

interface ConfettiParticlesProps {
  count?: number
}

/** Lightweight, dependency-free particle effect for celebratory moments. */
export function ConfettiParticles({ count = 20 }: ConfettiParticlesProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: 40 + Math.random() * 50,
        delay: Math.random() * 2,
        duration: 2.5 + Math.random() * 3,
      })),
    [count],
  )

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20" aria-hidden="true">
      {particles.map((particle, i) => (
        <span
          key={i}
          className="absolute w-1 h-1 bg-secondary rounded-full"
          style={{
            left: `${particle.left}vw`,
            top: `${particle.top}vh`,
            animation: `rise-fade ${particle.duration}s ${particle.delay}s infinite ease-out`,
          }}
        />
      ))}
    </div>
  )
}
