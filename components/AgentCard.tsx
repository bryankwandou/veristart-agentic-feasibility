'use client'

type AgentStatus = 'waiting' | 'working' | 'done'

interface AgentCardProps {
  name: string
  code: string
  phase: number
  status: AgentStatus
  output?: string
  duration?: string
  icon?: React.ReactNode
}

const iconMap: Record<string, React.ReactNode> = {
  ORC: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="2" /><line x1="8" y1="1" x2="8" y2="5" /><line x1="8" y1="11" x2="8" y2="15" />
      <line x1="1" y1="8" x2="5" y2="8" /><line x1="11" y1="8" x2="15" y2="8" />
      <line x1="3" y1="3" x2="5.5" y2="5.5" /><line x1="10.5" y1="10.5" x2="13" y2="13" />
    </svg>
  ),
  BMC: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  ),
  MKT: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="5" /><line x1="10.5" y1="10.5" x2="14" y2="14" />
      <polyline points="4,9 6,6 8,8 10,5" />
    </svg>
  ),
  CMP: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 2L14 5v4c0 3-3 5-6 6C5 16 2 14 2 11V5z" />
    </svg>
  ),
  SNT: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M1 8 Q4 3 8 8 Q12 13 15 8" />
    </svg>
  ),
  RSK: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 2L15 14H1z" /><line x1="8" y1="7" x2="8" y2="10" /><circle cx="8" cy="12" r="0.5" fill="currentColor" />
    </svg>
  ),
  REG: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="3" y="1" width="10" height="14" rx="1" /><line x1="5" y1="5" x2="11" y2="5" />
      <line x1="5" y1="8" x2="11" y2="8" /><line x1="5" y1="11" x2="8" y2="11" />
    </svg>
  ),
  FIN: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <polyline points="2,12 5,8 8,10 11,5 14,3" />
    </svg>
  ),
  REC: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" /><polyline points="5,8 7.5,10.5 11,6" />
    </svg>
  ),
}

export default function AgentCard({ name, code, phase, status, output, duration }: AgentCardProps) {
  const statusColor = {
    waiting: 'var(--ink-300)',
    working: 'var(--signal-amber)',
    done: 'var(--signal-teal)',
  }[status]

  const statusLabel = {
    waiting: 'menunggu',
    working: 'berjalan',
    done: 'selesai',
  }[status]

  return (
    <div
      style={{
        border: `1px solid ${status === 'working' ? 'var(--signal-amber)' : 'var(--line-hairline)'}`,
        borderRadius: 'var(--radius-card)',
        background: 'var(--card-fill)',
        padding: '12px 14px',
        minWidth: 160,
        transition: 'border-color 0.3s ease',
        animation: status === 'working' ? 'pulseBorder 1.2s ease-in-out infinite' : 'none',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        {/* Status dot */}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: statusColor,
            flexShrink: 0,
            transition: 'background 0.3s ease',
            animation: status === 'working' ? 'dotPulse 1.2s ease-in-out infinite' : 'none',
          }}
        />
        {/* Icon */}
        <span style={{ color: statusColor, flexShrink: 0, display: 'flex' }}>
          {iconMap[code]}
        </span>
        {/* Name */}
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.8125rem',
          fontWeight: 600,
          color: 'var(--ink-900)',
          flex: 1,
        }}>
          {name}
        </span>
      </div>

      {/* Phase eyebrow */}
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--ink-300)',
        marginBottom: 6,
      }}>
        FASE {phase}
      </p>

      {/* Output / status */}
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        color: status === 'done' ? 'var(--ink-600)' : 'var(--ink-300)',
        lineHeight: 1.5,
        minHeight: 32,
        transition: 'color 0.2s ease',
      }}>
        {status === 'done' && output ? output : status === 'working' ? 'memproses...' : '—'}
      </p>

      {/* Duration (done only) */}
      {status === 'done' && duration && (
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.6rem',
          color: 'var(--signal-teal)',
          marginTop: 4,
          letterSpacing: '0.04em',
        }}>
          selesai dalam {duration}
        </p>
      )}
    </div>
  )
}
