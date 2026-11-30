import { NextResponse, type NextRequest } from "next/server"

// Website enquiries are emailed to the firm through Resend. Nothing is stored.
// Needs RESEND_API_KEY and CONTACT_FROM_EMAIL (an address on a domain verified
// in Resend); CONTACT_TO_EMAIL defaults to cavineeth@cakvr.com.

const SERVICES: Record<string, string> = {
  accounting: "Accounting & Bookkeeping",
  audit: "Audit & Assurance",
  taxation: "Taxation (Income Tax / GST)",
  "business-incorporation": "Business Incorporation",
  "secretarial-works": "Secretarial & ROC Compliance",
  "virtual-cfo": "Virtual CFO",
  "business-valuation": "Business Valuation",
  "business-consultancy": "Business Consultancy",
  other: "Other",
}

const LIMITS = { name: 120, email: 200, phone: 30, message: 5000 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Best-effort throttle per server instance; enough to blunt casual form spam.
const recentByIp = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

function isThrottled(ip: string): boolean {
  const now = Date.now()
  const hits = (recentByIp.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recentByIp.set(ip, hits)
  return hits.length > MAX_PER_WINDOW
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)
}

function field(body: Record<string, unknown>, key: keyof typeof LIMITS): string {
  return String(body[key] ?? "").trim().slice(0, LIMITS[key])
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 })

  // Honeypot: real visitors never see or fill the "company" field.
  if (String(body.company ?? "").trim()) return NextResponse.json({ ok: true })

  const name = field(body, "name")
  const email = field(body, "email")
  const phone = field(body, "phone")
  const message = field(body, "message")
  const service = SERVICES[String(body.service ?? "")] || "Not specified"

  if (!name || !message) {
    return NextResponse.json({ error: "Please enter your name and a message." }, { status: 400 })
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isThrottled(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later or email us directly." }, { status: 429 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL || "cavineeth@cakvr.com"
  if (!apiKey || !from) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_FROM_EMAIL")
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 503 })
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Service", service],
  ]
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}\n`
  const html = `
    <h2 style="font-family:sans-serif;color:#0A0F25">New enquiry from cakvr.com</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b7280">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;margin-top:16px">${escapeHtml(message)}</p>`

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${service} — ${name}`,
        text,
        html,
      }),
    })
    if (!res.ok) {
      console.error("Resend rejected contact email", res.status, await res.text())
      return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 })
    }
  } catch (error) {
    console.error("Could not reach Resend", error)
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
