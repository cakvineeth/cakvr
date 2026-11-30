"use client"

import { useEffect, useState } from "react"

// Today's date, read only in the browser so server and client HTML never disagree.
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  return today
}
