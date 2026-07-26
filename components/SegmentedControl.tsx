'use client'
import { useState, useCallback } from 'react'

interface SegmentedControlProps {
  options: { value: string; label: string; sub?: string }[]
  value?: string
  onChange?: (val: string) => void
  className?: string
}

export default function SegmentedControl({ options, value, onChange, className }: SegmentedControlProps) {
  const [selected, setSelected] = useState(value || options[0]?.value || '')

  const handle = useCallback((val: string) => {
    setSelected(val)
    onChange?.(val)
  }, [onChange])

  return (
    <div className={className}>
      <div className="segmented">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={`segmented-option${selected === opt.value ? ' active' : ''}`}
            onClick={() => handle(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {/* Sub-caption for selected option */}
      {options.find(o => o.value === selected)?.sub && (
        <p
          style={{
            marginTop: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8125rem',
            color: 'var(--ink-300)',
            transition: 'opacity 0.2s ease',
          }}
        >
          {options.find(o => o.value === selected)?.sub}
        </p>
      )}
    </div>
  )
}
