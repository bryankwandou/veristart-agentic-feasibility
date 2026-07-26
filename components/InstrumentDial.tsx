'use client'
import { useEffect, useRef, useState } from 'react'

interface InstrumentDialProps {
  score?: number
  animate?: boolean
  size?: number
  mode?: 'static' | 'processing' | 'result'
  activeAgents?: number
}

function getZoneColor(score: number): string {
  if (score >= 75) return 'var(--signal-teal)'
  if (score >= 60) return 'var(--signal-amber)'
  if (score >= 45) return 'var(--signal-clay)'
  return 'var(--signal-rust)'
}

export default function InstrumentDial({
  score = 50,
  animate = false,
  size = 280,
  mode = 'static',
  activeAgents = 0,
}: InstrumentDialProps) {
  const [displayScore, setDisplayScore] = useState(mode === 'result' ? 0 : score)
  const [needleAngle, setNeedleAngle] = useState(mode === 'result' ? -135 : (score / 100) * 270 - 135)
  const animRef = useRef<number | null>(null)

  const cx = size / 2
  const cy = size / 2
  const R = size * 0.38
  const innerR = size * 0.28

  // Convert score 0–100 to angle -135° to +135° (270° sweep)
  const scoreToAngle = (s: number) => (s / 100) * 270 - 135

  useEffect(() => {
    if (mode !== 'result' || !animate) return
    const start = performance.now()
    const duration = 1400
    const targetAngle = scoreToAngle(score)

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3) // cubic ease-out
      const current = -135 + ease * (targetAngle + 135)
      const currentScore = Math.round(ease * score)
      setNeedleAngle(current)
      setDisplayScore(currentScore)
      if (t < 1) animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current) }
  }, [animate, score, mode])

  // SVG arc helper
  const polarToXY = (angle: number, r: number) => {
    const rad = (angle - 90) * (Math.PI / 180)
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    }
  }

  const arcPath = (startAngle: number, endAngle: number, r: number) => {
    const s = polarToXY(startAngle, r)
    const e = polarToXY(endAngle, r)
    const large = endAngle - startAngle > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
  }

  // Zones: -135° to +135° = 270° total
  // 0–44 = rust, 45–59 = clay, 60–74 = amber, 75–100 = teal
  const zones = [
    { from: 0, to: 44, color: 'var(--signal-rust)', label: 'NO-GO' },
    { from: 45, to: 59, color: 'var(--signal-clay)', label: 'REVISI' },
    { from: 60, to: 74, color: 'var(--signal-amber)', label: 'CONDITIONAL' },
    { from: 75, to: 100, color: 'var(--signal-teal)', label: 'GO' },
  ]

  // Tick marks
  const ticks = Array.from({ length: 21 }, (_, i) => i * 5) // 0,5,10,...100

  // Agent segments (9 segments around outer ring for processing mode)
  const agents = ['ORC', 'BMC', 'MKT', 'CMP', 'SNT', 'RSK', 'REG', 'FIN', 'REC']
  const agentColors = ['var(--ink-300)', 'var(--ink-300)', 'var(--signal-teal)', 'var(--signal-teal)',
    'var(--signal-teal)', 'var(--signal-amber)', 'var(--signal-amber)', 'var(--signal-clay)', 'var(--signal-teal)']

  return (
    <div
      style={{ width: size, height: size, position: 'relative', display: 'inline-block' }}
      className="select-none"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Outer ring (agent segments) - only in processing mode */}
        {mode === 'processing' && agents.map((agent, i) => {
          const segSpan = 270 / 9
          const segStart = -135 + i * segSpan
          const segEnd = segStart + segSpan - 2
          const outerR = R + size * 0.085
          const isActive = i < activeAgents
          const s = polarToXY(segStart, outerR)
          const e = polarToXY(segEnd, outerR)
          const large = segEnd - segStart > 180 ? 1 : 0
          return (
            <g key={agent}>
              <path
                d={`M ${s.x} ${s.y} A ${outerR} ${outerR} 0 ${large} 1 ${e.x} ${e.y}`}
                fill="none"
                stroke={isActive ? agentColors[i] : 'var(--line-hairline)'}
                strokeWidth={size * 0.025}
                strokeLinecap="round"
                style={{ transition: 'stroke 0.4s ease' }}
              />
            </g>
          )
        })}

        {/* Zone arcs */}
        {zones.map((z) => {
          const startAngle = -135 + (z.from / 100) * 270
          const endAngle = -135 + ((z.to + 1) / 100) * 270
          return (
            <path
              key={z.from}
              d={arcPath(startAngle, endAngle, R)}
              fill="none"
              stroke={z.color}
              strokeWidth={size * 0.045}
              opacity={0.25}
            />
          )
        })}

        {/* Tick marks */}
        {ticks.map((val) => {
          const angle = -135 + (val / 100) * 270
          const isMajor = val % 25 === 0
          const tickOuter = R + size * 0.01
          const tickInner = isMajor ? R - size * 0.06 : R - size * 0.035
          const s = polarToXY(angle, tickOuter)
          const e = polarToXY(angle, tickInner)
          return (
            <line
              key={val}
              x1={s.x} y1={s.y} x2={e.x} y2={e.y}
              stroke="var(--ink-300)"
              strokeWidth={isMajor ? 1.5 : 0.8}
              opacity={0.6}
            />
          )
        })}

        {/* Zone labels */}
        {[0, 25, 50, 75, 100].map((val) => {
          const angle = -135 + (val / 100) * 270
          const labelR = R - size * 0.13
          const pos = polarToXY(angle, labelR)
          return (
            <text
              key={val}
              x={pos.x} y={pos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={size * 0.055}
              fontFamily="var(--font-mono)"
              fill="var(--ink-300)"
              fontWeight="500"
            >
              {val}
            </text>
          )
        })}

        {/* Inner circle track */}
        <circle
          cx={cx} cy={cy} r={innerR}
          fill="var(--card-fill)"
          stroke="var(--line-hairline)"
          strokeWidth="1"
        />

        {/* Score display */}
        <text
          x={cx} y={cy - size * 0.03}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={mode === 'result' ? size * 0.18 : size * 0.14}
          fontFamily="var(--font-display)"
          fill={mode === 'result' ? getZoneColor(displayScore) : 'var(--ink-300)'}
          fontWeight="500"
        >
          {displayScore}
        </text>

        {/* Mode label below score */}
        {mode === 'processing' && (
          <text
            x={cx} y={cy + size * 0.15}
            textAnchor="middle"
            fontSize={size * 0.05}
            fontFamily="var(--font-mono)"
            fill="var(--ink-300)"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            ANALISIS...
          </text>
        )}

        {/* Needle */}
        <g transform={`translate(${cx}, ${cy}) rotate(${needleAngle + 90})`}
          style={mode === 'static' ? { animation: 'needleFloat 4s ease-in-out infinite', transformOrigin: '0 0' } : {}}>
          <polygon
            points={`0,${-innerR * 0.85} ${size * 0.018},${size * 0.04} ${-size * 0.018},${size * 0.04}`}
            fill="var(--ink-900)"
          />
          <circle r={size * 0.028} fill="var(--ink-900)" />
        </g>

        {/* Formula footer (result mode) */}
        {mode === 'result' && (
          <text
            x={cx} y={size - size * 0.1}
            textAnchor="middle"
            fontSize={size * 0.038}
            fontFamily="var(--font-mono)"
            fill="var(--ink-300)"
          >
            Market·BM·Risk·CA·Fin·Dem·Reg
          </text>
        )}
      </svg>
    </div>
  )
}
