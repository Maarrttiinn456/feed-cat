import { todayKey } from '../../utils/dateHelpers'

const CHART_H = 120
const BAR_WIDTH = 28
const GAP = 12

export default function WeeklyBarChart({ byDay, limit }) {
  const today = todayKey()
  const maxGrams = Math.max(...byDay.map((d) => d.totalGrams), limit, 1)

  const totalW = byDay.length * (BAR_WIDTH + GAP) - GAP
  const svgW = totalW + 20

  const limitY = CHART_H - (limit / maxGrams) * CHART_H

  const thisWeekTotal = byDay.reduce((s, d) => s + d.totalGrams, 0)
  const avgGrams = Math.round(thisWeekTotal / byDay.filter(d => d.totalGrams > 0).length) || 0

  return (
    <div className="bg-[var(--color-surface-container)] rounded-[var(--radius-lg)] p-4 mx-4">
      <div className="flex items-start justify-between mb-1">
        <div>
          <p className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-wide">Tento týden</p>
          <p className="font-display font-bold text-2xl text-[var(--color-on-surface)]">{thisWeekTotal}g</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--color-on-surface-variant)]">průměr/den</p>
          <p className="font-display font-semibold text-lg text-[var(--color-on-surface)]">{avgGrams}g</p>
        </div>
      </div>

      <svg viewBox={`0 0 ${svgW} ${CHART_H + 22}`} width="100%" className="overflow-visible mt-2">
        {/* Limit dashed line */}
        {limit > 0 && (
          <line
            x1="0" y1={limitY}
            x2={svgW} y2={limitY}
            stroke="var(--color-outline)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        )}

        {byDay.map((d, i) => {
          const x = i * (BAR_WIDTH + GAP) + 10
          const barH = Math.max((d.totalGrams / maxGrams) * CHART_H, d.totalGrams > 0 ? 4 : 0)
          const y = CHART_H - barH
          const isToday = d.dateKey === today

          return (
            <g key={d.dateKey}>
              {/* Background bar */}
              <rect
                x={x} y={0}
                width={BAR_WIDTH} height={CHART_H}
                rx="6"
                fill="var(--color-surface-container-high)"
              />
              {/* Data bar */}
              {d.totalGrams > 0 && (
                <rect
                  x={x} y={y}
                  width={BAR_WIDTH} height={barH}
                  rx="6"
                  fill={isToday ? 'var(--color-primary-container)' : 'var(--color-secondary-container)'}
                />
              )}
              {/* Day label */}
              <text
                x={x + BAR_WIDTH / 2}
                y={CHART_H + 16}
                textAnchor="middle"
                fontSize="10"
                fontWeight={isToday ? '700' : '400'}
                fill={isToday ? 'var(--color-primary)' : 'var(--color-on-surface-variant)'}
                fontFamily="Inter, sans-serif"
              >
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
