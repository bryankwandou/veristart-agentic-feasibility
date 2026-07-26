'use client'

interface ProgressStepperProps {
  steps: string[]
  current: number
  className?: string
}

export default function ProgressStepper({ steps, current, className }: ProgressStepperProps) {
  return (
    <div className={`flex items-start gap-0 ${className || ''}`}>
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            {/* Node */}
            <div className="flex flex-col items-center">
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: `1.5px solid ${done ? 'var(--ink-900)' : active ? 'var(--agentic)' : 'var(--line-hairline-strong)'}`,
                  background: done ? 'var(--ink-900)' : active ? 'var(--agentic)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.24s ease',
                  flexShrink: 0,
                }}
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <polyline points="2,6 5,9 10,3" stroke="var(--paper)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    color: active ? 'var(--paper)' : 'var(--ink-300)',
                  }}>
                    {i + 1}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.625rem',
                  fontWeight: 500,
                  color: active ? 'var(--ink-900)' : 'var(--ink-300)',
                  marginTop: 4,
                  textAlign: 'center',
                  opacity: active ? 1 : done ? 0.7 : 0.45,
                  maxWidth: 60,
                  transition: 'all 0.2s ease',
                }}
              >
                {label}
              </span>
            </div>
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: '1px',
                  background: done ? 'var(--ink-900)' : 'var(--line-hairline-strong)',
                  margin: '0 4px',
                  marginTop: '-14px',
                  transition: 'background 0.24s ease',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
