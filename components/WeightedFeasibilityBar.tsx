'use client'
import { useEffect, useRef } from 'react'

interface WeightedBarProps {
  scores?: number[]
  mode?: 'skeletal' | 'building' | 'full'
  activeSegment?: number
}

const SEGMENTS = [
  { code: 'MKT', label: 'Validasi Pasar', weight: 20 },
  { code: 'BM', label: 'Model Bisnis', weight: 18 },
  { code: 'RSK', label: 'Profil Risiko', weight: 17 },
  { code: 'CA', label: 'Posisi Kompetitif', weight: 15 },
  { code: 'FIN', label: 'Keberlanjutan Finansial', weight: 12 },
  { code: 'DEM', label: 'Validasi Demand', weight: 10 },
  { code: 'REG', label: 'Kelayakan Regulasi', weight: 8 },
]

// Demo scores that sum to ~68
const DEMO_SCORES = [78, 64, 52, 71, 60, 73, 81]

function getScoreColor(score: number): string {
  if (score >= 75) return 'var(--signal-teal)'
  if (score >= 60) return 'var(--signal-amber)'
  if (score >= 45) return 'var(--signal-clay)'
  return 'var(--signal-rust)'
}

export default function WeightedFeasibilityBar({
  scores = DEMO_SCORES,
  mode = 'skeletal',
  activeSegment = 0,
}: WeightedBarProps) {
  return (
    <div className="w-full">
      {/* Segment labels */}
      <div className="flex w-full mb-1" style={{ gap: '2px' }}>
        {SEGMENTS.map((seg, i) => (
          <div
            key={seg.code}
            style={{ flex: `0 0 ${seg.weight}%`, maxWidth: `${seg.weight}%` }}
            className="flex flex-col items-center"
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: mode === 'full' || (mode === 'building' && i < activeSegment)
                  ? 'var(--ink-600)'
                  : 'var(--ink-300)',
                transition: 'color 0.3s ease',
              }}
            >
              {seg.code}
            </span>
          </div>
        ))}
      </div>

      {/* Main bar */}
      <div
        style={{
          display: 'flex',
          height: '48px',
          gap: '2px',
          borderRadius: 'var(--radius-card)',
          overflow: 'hidden',
          border: '1px solid var(--line-hairline)',
        }}
      >
        {SEGMENTS.map((seg, i) => {
          const isActive = mode === 'full' || (mode === 'building' && i < activeSegment)
          const score = scores[i] || 0
          const fillColor = getScoreColor(score)
          const fillPct = isActive ? `${score}%` : '0%'

          return (
            <div
              key={seg.code}
              style={{
                flex: `0 0 calc(${seg.weight}% - 2px)`,
                maxWidth: `calc(${seg.weight}% - 2px)`,
                position: 'relative',
                background: 'var(--card-fill)',
                overflow: 'hidden',
              }}
              title={`${seg.label} — ${seg.weight}% bobot — skor: ${score}/100`}
            >
              {/* Fill bar */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: fillPct,
                  height: '100%',
                  background: fillColor,
                  opacity: 0.18,
                  transition: 'width 0.6s cubic-bezier(0.16,1,0.3,1)',
                }}
              />
              {/* Fill strong line */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: fillPct,
                  height: '3px',
                  background: fillColor,
                  transition: 'width 0.6s cubic-bezier(0.16,1,0.3,1)',
                }}
              />
              {/* Weight label */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '6px',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--ink-600)' : 'var(--ink-300)',
                  transition: 'color 0.3s ease',
                }}
              >
                {seg.weight}%
              </div>
              {/* Score overlay (full mode only) */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: '6px',
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: fillColor,
                  }}
                >
                  {score}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Weight labels below */}
      <div className="flex w-full mt-1" style={{ gap: '2px' }}>
        {SEGMENTS.map((seg) => (
          <div
            key={seg.code}
            style={{ flex: `0 0 ${seg.weight}%`, maxWidth: `${seg.weight}%` }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.55rem',
                color: 'var(--ink-300)',
                display: 'block',
                textAlign: 'center',
              }}
            >
              ×{seg.weight / 100}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
