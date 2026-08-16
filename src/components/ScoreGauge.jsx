// Tri-colour speedometer with a physical needle, matching the reference
// storyboard. Green (0–3) / amber (3–6) / red (6–10) segments along a top
// semicircle; the needle points to the computed score. Display only — the
// value is passed in.
const HEX = { red: '#C0392B', amber: '#D98E2B', green: '#1F8A4C' }

const CX = 100
const CY = 104
const R = 82

// Point on the top semicircle for a 0–10 score (score 0 = left, 10 = right).
function pt(r, score) {
  const t = ((180 - (score / 10) * 180) * Math.PI) / 180
  return [CX + r * Math.cos(t), CY - r * Math.sin(t)]
}

function arc(r, s1, s2) {
  const [x1, y1] = pt(r, s1)
  const [x2, y2] = pt(r, s2)
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export default function ScoreGauge({
  score,
  tone,
  band,
  lowLabel = 'LOW',
  highLabel = 'HIGH',
}) {
  const [nx, ny] = pt(R - 16, score)
  const color = HEX[tone]

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 128" className="w-56 max-w-full">
        {/* Coloured band segments */}
        <path d={arc(R, 0, 3)} fill="none" stroke={HEX.green} strokeWidth="14" strokeLinecap="round" />
        <path d={arc(R, 3.15, 6)} fill="none" stroke={HEX.amber} strokeWidth="14" />
        <path d={arc(R, 6.15, 10)} fill="none" stroke={HEX.red} strokeWidth="14" strokeLinecap="round" />

        {/* Needle */}
        <line
          x1={CX}
          y1={CY}
          x2={nx.toFixed(1)}
          y2={ny.toFixed(1)}
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ transition: 'all 900ms cubic-bezier(0.34,1.4,0.5,1)' }}
        />
        <circle cx={CX} cy={CY} r="7" fill={color} />
        <circle cx={CX} cy={CY} r="3" fill="#fff" />

        {/* End labels */}
        <text x="14" y="122" className="fill-slate-400" style={{ fontSize: '10px', fontWeight: 600 }}>
          {lowLabel}
        </text>
        <text x="186" y="122" textAnchor="end" className="fill-slate-400" style={{ fontSize: '10px', fontWeight: 600 }}>
          {highLabel}
        </text>
      </svg>

      <div className="-mt-2 flex flex-col items-center">
        <span
          className="rounded-full px-4 py-1 text-sm font-bold tracking-wide text-white"
          style={{ backgroundColor: color }}
        >
          {band}
        </span>
        <span className="mt-2 text-[13px] font-semibold tabular-nums text-slate-500">
          {score.toFixed(1)} / 10
        </span>
      </div>
    </div>
  )
}
