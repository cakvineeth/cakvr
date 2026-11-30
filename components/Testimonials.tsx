"use client"

import { useEffect, useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import Reveal from "@/components/motion/Reveal"

const testimonials = [
  {
    name: "Manoj Krishna",
    position: "Operations Head, Tristup Lifesciences Private Limited",
    quote:
      "People here are informative and have lots of patience. They are like your financial calendar: they will not forget to remind you of things on time. Service is highly professional and ethical. I wish them good luck and all the very best. Keep working the same way.",
  },
  {
    name: "Sujit Nair",
    position: "Founder and Principal Architect, SDEG",
    quote:
      "I've been working with Vineeth for over a year and have found him to be prompt, professional and polite. Strongly recommend!",
  },
  {
    name: "Aravind",
    position: "Managing Partner, A2Z Home Needs",
    quote:
      "Great experience working with them. Always available for our queries and provided the best guidance whenever we needed it, even beyond their work area. Thank you!",
  },
  {
    name: "Mohammed Adnan",
    position: "Managing Partner, Shepherdz Business Solutions",
    quote:
      "All my business taxation, accounts and filings have been handled by Mr Vineeth Reddy and his team for the past 3 years. A perfect guide and supporter, which most CAs are not. He has an amazing team working and learning with him. Thank you for playing a major role in building Shepherdz Business Solutions.",
  },
  {
    name: "Nikhileswar Reddy",
    position: "Managing Partner, Avanika Infra",
    quote:
      "Thank you for your excellent audit services. Your attention to detail, industry expertise and communication were exceptional. We appreciate the insights and recommendations you provided and would recommend you to anyone seeking a knowledgeable and experienced auditor.",
  },
  {
    name: "Bhanuprasad",
    position: "Professional",
    quote:
      "Mr Vineeth and team do a great job. I love their commitment and professionalism. They respond quickly and guide you in the right direction by explaining every aspect.",
  },
  {
    name: "Anil Kumar",
    position: "Professional and Entrepreneur",
    quote:
      "For the last 3 years Vineeth has taken care of our company's ITR and my personal ITR, and we have never had any issues with Vineeth and his team. I'm impressed by the team's approach and suggestions. He has very good knowledge of every aspect.",
  },
]

const AUTOPLAY_MS = 6000

interface TestimonialsProps {
  className?: string
  title?: string
  subtitle?: string
}

function TestimonialCard({ testimonial, featured }: { testimonial: (typeof testimonials)[number]; featured: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const long = testimonial.quote.length > 180

  return (
    <article
      className={`card-lift flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg border-t-4 ${
        featured ? "border-ca-purple lg:scale-105 lg:shadow-xl" : "border-ca-orange lg:opacity-90"
      }`}
    >
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-3 flex gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        <p className={`flex-grow text-[15px] italic leading-relaxed text-gray-700 ${expanded ? "" : "line-clamp-5"}`}>
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        {long && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 self-start text-sm font-medium text-ca-purple hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}

        <div className="mt-5 rounded-xl bg-gradient-to-r from-ca-purple to-ca-orange px-4 py-3">
          <h3 className="font-semibold text-white">{testimonial.name}</h3>
          <p className="mt-0.5 text-xs text-white/90">{testimonial.position}</p>
        </div>
      </div>
    </article>
  )
}

const Testimonials = ({
  className = "",
  title = "What Our Clients Say",
  subtitle = "TESTIMONIALS",
}: TestimonialsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = (index: number) => setCurrentIndex((index + testimonials.length) % testimonials.length)

  // Rotate every few seconds; restarts after a manual change and pauses on hover.
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => goTo(currentIndex + 1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [currentIndex, paused])

  return (
    <section className={`relative overflow-hidden py-14 xl:py-16 ${className}`}>
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ca-purple/10 to-ca-orange/10"></div>
      <div className="absolute left-10 top-16 -z-10 h-56 w-56 animate-float rounded-full bg-ca-purple/15 blur-xl"></div>
      <div
        className="absolute bottom-16 right-10 -z-10 h-64 w-64 animate-float rounded-full bg-ca-orange/15 blur-xl"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-8 2xl:max-w-7xl">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center rounded-full bg-ca-orange/20 px-4 py-1 text-sm font-semibold text-ca-orange">
            <span className="mr-2">✦</span>
            {subtitle}
            <span className="ml-2">✦</span>
          </div>
          <h2 className="mb-3 bg-gradient-to-r from-ca-purple to-ca-orange bg-clip-text text-[clamp(1.75rem,3vw,2.75rem)] font-bold tracking-tight text-transparent">
            {title}
          </h2>
          <p className="text-gray-700">Hear directly from our clients about their experience working with us</p>
        </Reveal>

        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Quote className="absolute -top-14 left-1/2 h-12 w-12 -translate-x-1/2 text-ca-purple/15" aria-hidden="true" />

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 xl:gap-6">
            {[0, 1, 2].map((offset) => {
              const index = (currentIndex + offset) % testimonials.length
              const testimonial = testimonials[index]
              return (
                <div
                  key={`${currentIndex}-${offset}`}
                  className={`animate-fade-up ${offset === 0 ? "" : "hidden lg:block"}`}
                  style={{ animationDelay: `${offset * 90}ms` }}
                >
                  <TestimonialCard testimonial={testimonial} featured={offset === 1} />
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={() => goTo(currentIndex - 1)}
              className="rounded-full border border-gray-200 bg-white p-2.5 shadow-md transition-all duration-300 hover:-translate-x-0.5 hover:border-ca-purple hover:text-ca-purple"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((t, index) => (
                <button
                  key={t.name}
                  onClick={() => goTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "w-8 bg-gradient-to-r from-ca-purple to-ca-orange" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={index === currentIndex}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(currentIndex + 1)}
              className="rounded-full border border-gray-200 bg-white p-2.5 shadow-md transition-all duration-300 hover:translate-x-0.5 hover:border-ca-purple hover:text-ca-purple"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
