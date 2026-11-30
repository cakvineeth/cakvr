"use client"

import type { CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowDown, CheckCircle2, CalendarClock } from "lucide-react"
import Link from "next/link"
import Aurora from "./Aurora"
import TalkToExpert from "./TalkToExpert"
import { useToday } from "./home/useToday"
import { daysUntil, upcomingComplianceEvents } from "@/lib/compliance"

// What the firm actually does day to day
const keyBenefits = [
  "Income tax and GST returns, refunds and assessments",
  "Tax litigation, appeals and scrutiny representation",
  "Statutory, tax and internal audits",
  "Incorporation, ROC filings and secretarial compliance",
]

// Staggered entrance: plain CSS, so the text is on screen as soon as the page paints.
const enter = (delayMs: number): CSSProperties => ({ animationDelay: `${delayMs}ms` })

const HeroSection = () => {
  const today = useToday()
  const nextDue = today ? upcomingComplianceEvents(today, 1)[0] : null
  const daysToNextDue = today && nextDue ? daysUntil(today, nextDue.date) : null

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ca-darkBlue via-ca-purple to-ca-darkBlue z-0">
        <div className="absolute inset-0 opacity-30">
          <Aurora colorStops={["#4A2880", "#6B40B0", "#0A0F25"]} blend={0.3} amplitude={0.8} speed={0.8} />
        </div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=800')] bg-repeat opacity-5"></div>
      </div>

      {/* Decorative glows, drifting slowly */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-ca-purple/20 blur-3xl animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-ca-orange/10 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 xl:px-8">
        <div className="pt-16 pb-16 md:pt-24 md:pb-20 xl:pt-32 xl:pb-28">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
            {/* Left column - Main content */}
            <div className="xl:col-span-7 space-y-7 xl:space-y-8">
              <div>
                <div
                  className="animate-fade-up inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium mb-6 border border-white/20"
                  style={enter(0)}
                >
                  <span className="relative mr-2 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ca-orange opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-ca-orange"></span>
                  </span>
                  Chartered Accountants · Bengaluru · Since 2020
                </div>

                <h1
                  className="animate-fade-up text-[clamp(2.5rem,4.2vw,4.5rem)] font-bold text-white leading-tight tracking-tight drop-shadow-md"
                  style={enter(100)}
                >
                  Chartered Accountants for <span className="text-gradient-pan">tax, audit</span> and compliance
                </h1>

                <p
                  className="animate-fade-up mt-6 text-lg xl:text-xl text-white/90 max-w-2xl leading-relaxed drop-shadow-sm"
                  style={enter(200)}
                >
                  K Vineeth Reddy & Co LLP works with businesses and individuals across India on taxation, GST, audit,
                  accounting, company law compliance and virtual CFO support.
                </p>

                {/* Key benefits: two on phones so the buttons stay near the top */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {keyBenefits.map((benefit, index) => (
                    <div
                      key={benefit}
                      className={`animate-fade-up items-start group ${index >= 2 ? "hidden sm:flex" : "flex"}`}
                      style={enter(300 + index * 80)}
                    >
                      <CheckCircle2 className="h-5 w-5 text-ca-orange mr-2 mt-1 flex-shrink-0 transition-transform duration-300 group-hover:scale-125" />
                      <span className="text-white/90">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="animate-fade-up mt-10 flex flex-col sm:flex-row gap-4" style={enter(650)}>
                  <Button
                    className="btn-shine bg-ca-orange hover:bg-ca-lightOrange text-white px-6 xl:px-8 py-5 xl:py-6 rounded-md flex items-center group shadow-lg shadow-ca-orange/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ca-orange/40 text-base xl:text-lg"
                    asChild
                  >
                    <Link href="/contact">
                      Contact Us{" "}
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 xl:px-8 py-5 xl:py-6 rounded-md flex items-center group shadow-md transition-all duration-300 hover:-translate-y-0.5 text-base xl:text-lg"
                    onClick={scrollToServices}
                  >
                    Explore Services{" "}
                    <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                  </Button>
                </div>
              </div>

              {/* Next statutory due date */}
              {nextDue && daysToNextDue !== null && (
                <Link
                  href="/knowledge"
                  className="animate-fade-up group inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/25 hover:bg-white/10"
                >
                  <CalendarClock className="h-6 w-6 flex-shrink-0 text-ca-orange transition-transform duration-300 group-hover:rotate-12" />
                  <span className="text-sm text-white">
                    Next due date: <span className="font-semibold">{nextDue.title}</span> ·{" "}
                    {new Date(`${nextDue.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    <span className="ml-2 font-semibold text-ca-orange">
                      {daysToNextDue === 0 ? "today" : daysToNextDue === 1 ? "tomorrow" : `in ${daysToNextDue} days`}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-white/60 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </div>

            {/* Right column - image carousel */}
            <div className="xl:col-span-5 animate-fade-up" style={enter(400)}>
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -top-6 -left-6 w-24 h-24 rounded-lg bg-ca-orange/20 blur-lg animate-float"></div>
                <div
                  className="absolute -bottom-6 -right-6 w-24 h-24 rounded-lg bg-ca-purple/20 blur-lg animate-float"
                  style={{ animationDelay: "1.5s" }}
                ></div>

                <TalkToExpert />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="animate-fade-up" style={enter(1200)}>
          <button
            type="button"
            onClick={scrollToServices}
            aria-label="Scroll down"
            className="w-8 h-12 rounded-full border-2 border-white/70 flex items-center justify-center animate-bounce"
          >
            <span className="w-1 h-3 bg-white/70 rounded-full animate-pulse"></span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
