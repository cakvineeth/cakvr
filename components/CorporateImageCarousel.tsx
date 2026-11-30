"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  {
    src: "/images/carousel/corporate-meeting.jpg",
    alt: "Corporate Meeting",
    caption: "Strategic Business Consultations",
  },
  {
    src: "/images/carousel/financial-analysis.jpg",
    alt: "Financial Analysis",
    caption: "Comprehensive Financial Analysis",
  },
  {
    src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=75",
    alt: "Professional reviewing and signing documents",
    caption: "Effective Tax Planning Strategies",
  },
  {
    src: "/images/carousel/audit-services.jpg",
    alt: "Audit Services",
    caption: "Thorough Audit Services",
  },
]

// Slides advance when the active dot's progress bar finishes filling (5s), so
// hovering pauses both the bar and the slideshow together.
export default function CorporateImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  // The slide fading out keeps its zoom so it doesn't snap back mid-crossfade.
  const [previousIndex, setPreviousIndex] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  // Bumped each time a slide becomes active, so its zoom restarts then and only then.
  const [activations, setActivations] = useState<number[]>(() => images.map((_, i) => (i === 0 ? 1 : 0)))

  const goTo = (index: number) => {
    const next = (index + images.length) % images.length
    if (next === currentIndex) return
    setPreviousIndex(currentIndex)
    setCurrentIndex(next)
    setActivations((counts) => counts.map((n, i) => (i === next ? n + 1 : n)))
  }

  return (
    <div
      className="group/carousel relative w-full h-[360px] md:h-[420px] xl:h-[500px] rounded-xl overflow-hidden shadow-lg shadow-black/30 shimmer-bg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((image, index) => {
        const active = index === currentIndex
        const zooming = active || index === previousIndex
        return (
          <div
            key={image.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!active}
          >
            <div
              key={`zoom-${activations[index]}`}
              className={`absolute inset-0 ${zooming ? "animate-ken-burns" : ""}`}
              style={{ animationPlayState: paused && active ? "paused" : "running" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="(max-width: 1280px) 100vw, 600px"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 pb-10 text-white">
              <h3
                key={`caption-${activations[index]}`}
                className={`text-xl xl:text-2xl font-semibold ${active ? "animate-fade-up" : ""}`}
                style={{ animationDelay: "250ms" }}
              >
                {image.caption}
              </h3>
            </div>
          </div>
        )
      })}

      {/* Navigation buttons appear on hover */}
      <button
        onClick={() => goTo(currentIndex - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/35 rounded-full p-2 text-white transition-all duration-300 opacity-70 group-hover/carousel:opacity-100 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => goTo(currentIndex + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/35 rounded-full p-2 text-white transition-all duration-300 opacity-70 group-hover/carousel:opacity-100 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Progress-bar indicators */}
      <div className="absolute bottom-4 left-6 right-6 flex gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            onClick={() => goTo(index)}
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/30 transition-colors hover:bg-white/50"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex}
          >
            {index < currentIndex && <span className="absolute inset-0 bg-white/80" />}
            {index === currentIndex && (
              <span
                key={`progress-${currentIndex}`}
                className="absolute inset-0 origin-left animate-progress bg-white"
                style={{ animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={() => goTo(currentIndex + 1)}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
