'use client'
import { useState, useEffect } from 'react'

interface InkModeToggleProps {
  className?: string
}

export default function InkModeToggle({ className }: InkModeToggleProps) {
  const [mode, setMode] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-ink-mode', mode)
  }, [mode])

  return (
    <button
      type="button"
      onClick={() => setMode(m => m === 'light' ? 'dark' : 'light')}
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        border: '1px solid var(--line-hairline-strong)',
        borderRadius: 'var(--radius-chip)',
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6875rem',
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--ink-600)',
        transition: 'all var(--motion-micro)',
      }}
      title="Ganti mode tampilan (untuk presentasi di layar terang/gelap)"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        {mode === 'light' ? (
          <path d="M7 2V1M7 13V12M2 7H1M13 7H12M3.5 3.5L2.8 2.8M11.2 11.2L10.5 10.5M3.5 10.5L2.8 11.2M11.2 2.8L10.5 3.5M7 10a3 3 0 100-6 3 3 0 000 6z" />
        ) : (
          <path d="M10 7a3 3 0 11-6 0 4.5 4.5 0 006 0z" />
        )}
      </svg>
      {mode === 'light' ? 'INK LIGHT' : 'INK DARK'}
    </button>
  )
}
