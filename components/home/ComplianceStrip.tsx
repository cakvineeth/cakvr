"use client"

import Link from "next/link"
import { ArrowRight, CalendarClock } from "lucide-react"
import { daysUntil, upcomingComplianceEvents, type EventType } from "@/lib/compliance"
import { useToday } from "./useToday"
import Reveal from "@/components/motion/Reveal"

const TYPE_STYLES: Record<EventType, { label: string; className: string }> = {
  gst: { label: "GST", className: "bg-blue-50 text-blue-700" },
  "income-tax": { label: "Income Tax", className: "bg-emerald-50 text-emerald-700" },
  tds: { label: "TDS", className: "bg-purple-50 text-purple-700" },
  roc: { label: "ROC", className: "bg-orange-50 text-orange-700" },
  msme: { label: "MSME", className: "bg-rose-50 text-rose-700" },
}

function whenLabel(days: number): string {
  if (days === 0) return "Due today"
  if (days === 1) return "Due tomorrow"
  return `In ${days} days`
}

// The next few statutory due dates, counted down from today.
export default function ComplianceStrip() {
  const today = useToday()
  const events = today ? upcomingComplianceEvents(today, 4) : []

  return (
    <section className="border-b border-gray-100 bg-ca-lightGray py-12" aria-labelledby="due-dates-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-8 2xl:max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-ca-purple">
              <CalendarClock className="h-4 w-4" /> Compliance calendar
            </p>
            <h2 id="due-dates-heading" className="text-2xl font-bold text-ca-darkBlue md:text-3xl">
              Upcoming due dates
            </h2>
          </div>
          <Link href="/knowledge" className="flex items-center gap-1 text-sm font-medium text-ca-purple hover:underline">
            Full calendar <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {today === null
            ? Array.from({ length: 4 }, (_, i) => (
                <li key={i} className="h-36 animate-pulse rounded-xl bg-white" aria-hidden="true" />
              ))
            : events.map((event, index) => {
                const days = daysUntil(today, event.date)
                const style = TYPE_STYLES[event.type]
                return (
                  <Reveal
                    as="li"
                    key={event.id}
                    delay={index * 90}
                    className="card-lift flex flex-col rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${style.className}`}>
                        {style.label}
                      </span>
                      <span
                        className={`flex items-center gap-1.5 text-xs font-semibold ${days <= 3 ? "text-ca-orange" : "text-gray-500"}`}
                      >
                        {days <= 3 && (
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ca-orange opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-ca-orange" />
                          </span>
                        )}
                        {whenLabel(days)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-ca-darkBlue">{event.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {new Date(`${event.date}T00:00:00`).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </Reveal>
                )
              })}
        </ol>
        <p className="mt-4 text-xs text-gray-500">
          Common reference dates. Due dates can shift for holidays, turnover categories or official extensions.
        </p>
      </div>
    </section>
  )
}
