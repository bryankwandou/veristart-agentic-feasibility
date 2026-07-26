'use client'
import { useCallback, useState } from 'react'

interface ChipOption { value: string; label: string }

interface MultiChipProps {
  options: ChipOption[]
  value?: string[]
  onChange?: (vals: string[]) => void
  max?: number
  className?: string
}

export default function MultiChip({ options, value, onChange, max, className }: MultiChipProps) {
  const [selected, setSelected] = useState<string[]>(value || [])

  const toggle = useCallback((val: string) => {
    setSelected(prev => {
      let next: string[]
      if (prev.includes(val)) {
        next = prev.filter(v => v !== val)
      } else {
        if (max && prev.length >= max) return prev
        next = [...prev, val]
      }
      onChange?.(next)
      return next
    })
  }, [onChange, max])

  return (
    <div className={`flex flex-wrap gap-2 ${className || ''}`}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`chip${selected.includes(opt.value) ? ' active' : ''}`}
          onClick={() => toggle(opt.value)}
          aria-pressed={selected.includes(opt.value)}
        >
          {selected.includes(opt.value) && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <polyline points="2,6 5,9 10,3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {opt.label}
        </button>
      ))}
    </div>
  )
}
