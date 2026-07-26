'use client'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  target: number
  duration?: number
  className?: string
  style?: React.CSSProperties
}

export default function CountUp({ target, duration = 1400, className, style }: CountUpProps) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(ease * target))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])

  return (
    <span ref={ref} className={className} style={style}>
      {value}
    </span>
  )
}
