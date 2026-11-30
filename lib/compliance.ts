// Common statutory due dates used by the Knowledge Center calendar and the
// home page "Due this month" strip. Dates are standard reference dates and can
// shift for holidays, turnover categories or official extensions.

export type EventType = "gst" | "income-tax" | "tds" | "roc" | "msme"

export type ComplianceEvent = {
  id: string
  title: string
  date: string
  time: string
  location: string
  type: EventType
  description: string
}

export const dateFor = (year: number, monthIndex: number, day: number) =>
  `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`

const addEvent = (
  events: ComplianceEvent[],
  year: number,
  monthIndex: number,
  day: number,
  type: EventType,
  title: string,
  description: string,
) => {
  events.push({
    id: `${year}-${monthIndex + 1}-${day}-${type}-${title}`,
    title,
    date: dateFor(year, monthIndex, day),
    time: "Due date",
    location: "Compliance filing",
    type,
    description,
  })
}

export const buildComplianceEvents = (year: number): ComplianceEvent[] => {
  const events: ComplianceEvent[] = []

  for (let month = 0; month < 12; month += 1) {
    addEvent(events, year, month, 7, "tds", "TDS/TCS Payment", "Monthly TDS/TCS payment due for deductions collected in the previous month.")
    addEvent(events, year, month, 11, "gst", "GSTR-1 Filing", "Monthly outward supplies return due for regular GST taxpayers.")
    addEvent(events, year, month, 20, "gst", "GSTR-3B Filing", "Monthly GST summary return and tax payment due date.")
  }

  addEvent(events, year, 0, 31, "tds", "Quarterly TDS Return", "TDS return for October to December quarter.")
  addEvent(events, year, 4, 31, "tds", "Quarterly TDS Return", "TDS return for January to March quarter.")
  addEvent(events, year, 6, 31, "tds", "Quarterly TDS Return", "TDS return for April to June quarter.")
  addEvent(events, year, 9, 31, "tds", "Quarterly TDS Return", "TDS return for July to September quarter.")

  addEvent(events, year, 2, 15, "income-tax", "Advance Tax - Final Instalment", "Final advance tax instalment for the financial year.")
  addEvent(events, year, 5, 15, "income-tax", "Advance Tax - First Instalment", "First advance tax instalment for the financial year.")
  addEvent(events, year, 6, 31, "income-tax", "ITR Filing - Non Audit", "Income tax return due date for individuals and non-audit taxpayers.")
  addEvent(events, year, 8, 15, "income-tax", "Advance Tax - Second Instalment", "Second advance tax instalment for the financial year.")
  addEvent(events, year, 8, 30, "income-tax", "Tax Audit Report", "Tax audit report filing due date, where applicable.")
  addEvent(events, year, 9, 31, "income-tax", "ITR Filing - Audit Cases", "Income tax return due date for taxpayers requiring audit.")
  addEvent(events, year, 10, 30, "income-tax", "Transfer Pricing Return", "Return due date for cases requiring transfer pricing report.")
  addEvent(events, year, 11, 15, "income-tax", "Advance Tax - Third Instalment", "Third advance tax instalment for the financial year.")

  addEvent(events, year, 8, 30, "roc", "DIR-3 KYC", "Annual KYC due date for DIN holders, as applicable.")
  addEvent(events, year, 9, 29, "roc", "AOC-4 Filing", "Financial statements filing due date for companies after AGM.")
  addEvent(events, year, 10, 29, "roc", "MGT-7 / MGT-7A Filing", "Annual return filing due date for companies after AGM.")

  addEvent(events, year, 3, 30, "msme", "MSME Form 1 - Half Yearly", "MSME outstanding dues return for October to March period.")
  addEvent(events, year, 9, 31, "msme", "MSME Form 1 - Half Yearly", "MSME outstanding dues return for April to September period.")

  return events.sort((a, b) => a.date.localeCompare(b.date))
}

/** Due dates from today onwards (inclusive), across the year boundary. */
export function upcomingComplianceEvents(from: Date, limit: number): ComplianceEvent[] {
  const todayKey = dateFor(from.getFullYear(), from.getMonth(), from.getDate())
  return [...buildComplianceEvents(from.getFullYear()), ...buildComplianceEvents(from.getFullYear() + 1)]
    .filter((event) => event.date >= todayKey)
    .slice(0, limit)
}

/** Whole days from `from` (local date) until an ISO yyyy-mm-dd due date. */
export function daysUntil(from: Date, isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number)
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  return Math.round((new Date(y, m - 1, d).getTime() - start.getTime()) / 86_400_000)
}
