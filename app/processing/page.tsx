'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import WeightedFeasibilityBar from '@/components/WeightedFeasibilityBar'
import InstrumentDial from '@/components/InstrumentDial'

const AGENTS = [
  { code: 'ORC', name: 'Orchestrator', phase: 1, delay: 800, output: 'Prioritas strategis ditetapkan: validasi pasar & risiko operasional', duration: '0.8d' },
  { code: 'BMC', name: 'BMC Agent', phase: 2, delay: 1900, output: '5 blok inti tersusun · business_model_score: 64', duration: '1.1d' },
  { code: 'MKT', name: 'Market Research', phase: 3, delay: 3200, output: 'TAM Rp 4,2 T · SAM Rp 620 M · market_score: 78', duration: '1.3d' },
  { code: 'CMP', name: 'Competitor Analysis', phase: 3, delay: 3600, output: '3 kompetitor teridentifikasi · competitive_advantage_score: 71', duration: '1.5d' },
  { code: 'SNT', name: 'Sentiment & Social', phase: 3, delay: 4100, output: '7 metode scraping · validated_demand_score: 73', duration: '1.8d' },
  { code: 'RSK', name: 'Risk Analysis', phase: 4, delay: 5500, output: '3 risiko kritis teridentifikasi · overall_risk_score: 48', duration: '1.1d' },
  { code: 'REG', name: 'Regulatory Intelligence', phase: 4, delay: 5900, output: 'Status OJK: dalam pengawasan · regulatory_feasibility_score: 81', duration: '0.9d' },
  { code: 'FIN', name: 'Financial Modeling', phase: 5, delay: 7400, output: 'Proyeksi 3 tahun disusun · financial_sustainability_score: 60', duration: '1.4d' },
  { code: 'REC', name: 'Recommendation', phase: 6, delay: 9200, output: 'Skor gabungan 68 · CONDITIONAL GO · analisis selesai', duration: '0.8d' },
]

const PHASE_LABELS = [
  'Inisialisasi Strategis',
  'Penyusunan BMC',
  'Riset Paralel',
  'Analisis Risiko',
  'Proyeksi Finansial',
  'Rekomendasi & Skor',
]

type Status = 'waiting' | 'working' | 'done'

export default function ProcessingPage() {
  const router = useRouter()
  const [statuses, setStatuses] = useState<Status[]>(Array(9).fill('waiting'))
  const [activeSegments, setActiveSegments] = useState(0)
  const [activePhase, setActivePhase] = useState(0)
  const [speed, setSpeed] = useState(1)
  const speedRef = useRef(1)
  const startedRef = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => { speedRef.current = speed }, [speed])

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const timers: ReturnType<typeof setTimeout>[] = []

    AGENTS.forEach((agent, i) => {
      // Start working
      const workDelay = agent.delay - 600
      timers.push(setTimeout(() => {
        setStatuses(prev => {
          const n = [...prev]; n[i] = 'working'; return n
        })
        setActivePhase(agent.phase - 1)
      }, Math.max(200, workDelay) / speedRef.current))

      // Done
      timers.push(setTimeout(() => {
        setStatuses(prev => {
          const n = [...prev]; n[i] = 'done'; return n
        })
        // Activate bar segment (skip ORC — it has no score segment)
        if (i > 0) setActiveSegments(s => s + 1)

        // Auto-advance to results after last agent
        if (i === AGENTS.length - 1) {
          setTimeout(() => router.push('/results'), 1500 / speedRef.current)
        }
      }, agent.delay / speedRef.current))
    })

    return () => timers.forEach(clearTimeout)
  }, [router])

  // GSAP entrance
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      if (containerRef.current) {
        const rows = containerRef.current.querySelectorAll('[data-agent-row]')
        gsap.fromTo(rows,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' }
        )
      }
    }
    init()
  }, [])

  const currentPhase = AGENTS.filter(a => statuses[AGENTS.indexOf(a)] !== 'waiting').reduce((max, a) => Math.max(max, a.phase), 0)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--paper)', color: 'var(--ink-900)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ maxWidth: 720, width: '100%', marginBottom: 40 }}>
        <p className="eyebrow" style={{ marginBottom: 8 }}>PROSES BERJALAN</p>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
          fontWeight: 300,
          color: 'var(--ink-900)',
          marginBottom: 8,
        }}>
          Menganalisis kelayakan ide Anda...
        </h1>
        <p className="body" style={{ color: 'var(--ink-600)' }}>
          9 agen AI berjalan melalui 6 fase — total estimasi 10–14 detik.
        </p>
      </div>

      {/* Phase stepper */}
      <div style={{ maxWidth: 720, width: '100%', marginBottom: 36, display: 'flex', gap: 0 }}>
        {PHASE_LABELS.map((label, i) => {
          const done = i < currentPhase - 1
          const active = i === currentPhase - 1
          return (
            <div key={label} style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              position: 'relative',
            }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%',
                background: done ? 'var(--signal-teal)' : active ? 'var(--agentic)' : 'transparent',
                border: `1.5px solid ${done ? 'var(--signal-teal)' : active ? 'var(--agentic)' : 'var(--line-hairline-strong)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s ease',
                animation: active ? 'dotPulse 1.2s ease-in-out infinite' : 'none',
              }}>
                {done && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <polyline points="2,5 4.5,7.5 8.5,3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.55rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: done ? 'var(--signal-teal)' : active ? 'var(--agentic)' : 'var(--ink-300)',
                textAlign: 'center',
                lineHeight: 1.3,
                transition: 'color 0.3s ease',
              }}>
                {label}
              </span>
              {/* Connector */}
              {i < PHASE_LABELS.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: 12,
                  left: '50%',
                  width: '100%',
                  height: 1,
                  background: done ? 'var(--signal-teal)' : 'var(--line-hairline)',
                  transition: 'background 0.3s ease',
                }} />
              )}
            </div>
          )
        })}
      </div>

      {/* Agent rows */}
      <div ref={containerRef} style={{ maxWidth: 720, width: '100%', marginBottom: 40 }}>
        {AGENTS.map((agent, i) => {
          const status = statuses[i]
          return (
            <div
              key={agent.code}
              data-agent-row
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid var(--line-hairline)',
                opacity: status === 'waiting' ? 0.45 : 1,
                transition: 'opacity 0.3s ease',
              }}
            >
              {/* Status dot */}
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: status === 'done' ? 'var(--signal-teal)' : status === 'working' ? 'var(--signal-amber)' : 'var(--ink-300)',
                flexShrink: 0,
                marginRight: 14,
                transition: 'background 0.3s ease',
                animation: status === 'working' ? 'dotPulse 1.2s ease-in-out infinite' : 'none',
              }} />

              {/* Name */}
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'var(--ink-900)',
                minWidth: 200,
              }}>
                {agent.name}
              </span>

              {/* Dotted leader */}
              <div className="leader-line" />

              {/* Status right */}
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: status === 'done' ? 'var(--signal-teal)' : status === 'working' ? 'var(--signal-amber)' : 'var(--ink-300)',
                flexShrink: 0,
                transition: 'color 0.3s ease',
                textAlign: 'right',
              }}>
                {status === 'done'
                  ? `selesai (${agent.duration})`
                  : status === 'working'
                  ? 'berjalan...'
                  : 'menunggu'}
              </span>
            </div>
          )
        })}
      </div>

      {/* Output snippet (latest done agent) */}
      {(() => {
        const lastDone = [...AGENTS].reverse().find((_, ri) => statuses[AGENTS.length - 1 - ri] === 'done')
        if (!lastDone) return null
        return (
          <div style={{
            maxWidth: 720, width: '100%', marginBottom: 32,
            padding: '12px 16px',
            background: 'var(--card-fill)',
            border: '1px solid var(--signal-teal)',
            borderRadius: 'var(--radius-card)',
            borderLeft: '3px solid var(--signal-teal)',
          }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--signal-teal)', marginBottom: 2 }}>
              {lastDone.name}
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--ink-600)' }}>
              {lastDone.output}
            </p>
          </div>
        )
      })()}

      {/* Weighted bar building */}
      <div style={{ maxWidth: 720, width: '100%', marginBottom: 32 }}>
        <p className="eyebrow" style={{ marginBottom: 12 }}>AKUMULASI SKOR — DIPERBARUI PER AGEN</p>
        <WeightedFeasibilityBar mode="building" activeSegment={activeSegments} />
      </div>

      {/* Speed control */}
      <button
        type="button"
        onClick={() => setSpeed(s => s === 1 ? 3 : 1)}
        className="btn btn-secondary btn-sm"
        style={{ marginTop: 8 }}
      >
        {speed === 1 ? 'Percepat simulasi' : 'Kecepatan normal'}
      </button>
    </div>
  )
}
