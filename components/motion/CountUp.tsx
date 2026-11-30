"use client"

import { useEffect, useState } from "react"
import { useInViewOnce } from "./useInViewOnce"

// Counts from `from` to `to` when scrolled into view, e.g. 0 → 7 for "7+".
export default function CountUp({
  to,
  from = 0,
  suffix = "",
  duration = 1400,
  className = "",
}: {
  to: number
  from?: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const [ref, inView] = useInViewOnce<HTMLSpanElement>(0.5)
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!inView) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(from + (to - from) * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, from, to, duration])

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  )
}
