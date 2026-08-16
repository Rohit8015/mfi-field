import { useEffect, useRef, useState } from 'react'

const HEX = {
  red: '#C0392B',
  amber: '#D98E2B',
  green: '#1F8A4C',
}

const DURATION = 1500

// Circular 0-10 dial. The arc and the number sweep up from zero together over
// 1.5s, speedometer-style, whenever the score changes.
export default function ScoreRing({ score, tone, band, outOfLabel = 'out of 10' }) {
  const size = 168
  const stroke = 14
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const color = HEX[tone]

  const [shown, setShown] = useState(0)
  const frame = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    )?.matches
    if (reduce) {
      setShown(score)
      return
    }

    let start = null
    const step = (t) => {
      if (start === null) start = t
      const p = Math.min((t - start) / DURATION, 1)
      // ease-out so it settles like a needle rather than stopping dead
      setShown(score * (1 - Math.pow(1 - p, 3)))
      if (p < 1) frame.current = requestAnimationFrame(step)
    }
    setShown(0)
    frame.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame.current)
  }, [score])

  const filled = (shown / 10) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
            style={{ transition: 'stroke 300ms ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold tabular-nums text-navy">
            {shown.toFixed(1)}
          </span>
          <span className="text-xs text-slate-400">{outOfLabel}</span>
        </div>
      </div>
      <span
        className="mt-3 rounded-full px-4 py-1 text-sm font-bold tracking-wide text-white"
        style={{ backgroundColor: color }}
      >
        {band}
      </span>
    </div>
  )
}
