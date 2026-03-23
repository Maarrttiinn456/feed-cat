// Semi-circle tachometer gauge
// Arc goes from 210° (bottom-left) to 330° (bottom-right) = 240° sweep
const RADIUS = 90
const CX = 110
const CY = 110
const SWEEP = 240 // degrees
const START_ANGLE = 210 // degrees from 3-o'clock (right)

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`
}

function gaugeColor(ratio) {
  if (ratio < 0.6) return '#4caf50'
  if (ratio < 0.85) return '#f9873e'
  return '#e53935'
}

export default function GaugeMeter({ eaten, limit }) {
  const ratio = limit > 0 ? Math.min(eaten / limit, 1) : 0
  const remaining = Math.max(limit - eaten, 0)
  const filledDeg = ratio * SWEEP
  const endAngle = START_ANGLE + filledDeg

  const trackPath = describeArc(CX, CY, RADIUS, START_ANGLE, START_ANGLE + SWEEP)
  const fillPath = filledDeg > 0 ? describeArc(CX, CY, RADIUS, START_ANGLE, endAngle) : null
  const color = gaugeColor(ratio)

  return (
    <div className="flex flex-col items-center py-4">
      <svg viewBox="0 0 220 160" width="240" height="174" aria-label={`Snědeno ${eaten}g z ${limit}g`}>
        {/* Track */}
        <path
          d={trackPath}
          fill="none"
          stroke="var(--color-surface-container-high)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Fill */}
        {fillPath && (
          <path
            d={fillPath}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
        )}
        {/* Center labels */}
        <text x={CX} y={CY - 12} textAnchor="middle" fontSize="13" fill="var(--color-on-surface-variant)" fontFamily="Inter, sans-serif">
          snědeno
        </text>
        <text x={CX} y={CY + 18} textAnchor="middle" fontSize="32" fontWeight="800" fill="var(--color-on-surface)" fontFamily="Plus Jakarta Sans, sans-serif">
          {eaten}g
        </text>
        <text x={CX} y={CY + 38} textAnchor="middle" fontSize="13" fill="var(--color-on-surface-variant)" fontFamily="Inter, sans-serif">
          zbývá {remaining}g
        </text>
      </svg>
      <p className="text-xs text-[var(--color-on-surface-variant)] -mt-2">
        denní limit: <strong className="text-[var(--color-on-surface)]">{limit}g</strong>
      </p>
    </div>
  )
}
