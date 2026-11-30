"use client"

import type { ElementType, ReactNode } from "react"
import { useInViewOnce } from "./useInViewOnce"

// Fades its content up into place the first time it scrolls into view.
// `delay` (ms) staggers items in a grid.
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode
  delay?: number
  as?: ElementType
  className?: string
}) {
  const [ref, inView] = useInViewOnce<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
