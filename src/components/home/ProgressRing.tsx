interface ProgressRingProps {
  percent: number
  size?: number
}

const RADIUS = 88
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ProgressRing({ percent, size = 192 }: ProgressRingProps) {
  const clamped = Math.min(100, Math.max(0, percent))
  const offset = CIRCUMFERENCE * (1 - clamped / 100)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 192 192" className="w-full h-full">
        <circle cx={96} cy={96} r={RADIUS} fill="transparent" stroke="#101415" strokeWidth={8} />
        <circle
          className="progress-ring"
          cx={96}
          cy={96}
          r={RADIUS}
          fill="transparent"
          stroke="#95d3ba"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-label-md font-label-md text-secondary opacity-80 uppercase tracking-widest">
          Progress
        </span>
        <span className="text-[42px] font-bold text-on-surface">{clamped}%</span>
      </div>
    </div>
  )
}
