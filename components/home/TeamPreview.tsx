import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "@/components/motion/Reveal"

const PEOPLE = [
  {
    name: "K Vineeth Reddy",
    role: "Founder & Managing Partner",
    image: "/images/founder-vineeth-reddy.jpg",
    credentials: ["FCA", "DISA", "FAFD"],
    summary:
      "Over 8 years in direct and indirect taxation, tax litigation and audit. Represents clients in assessments, appeals and scrutiny proceedings.",
  },
  {
    name: "Swathi Vaka",
    role: "Partner, Chartered Accountant",
    image: "/images/about/partner-swathi-vaka.jpg",
    credentials: ["CA", "Former PwC"],
    summary:
      "Four years of global audit experience across healthcare, manufacturing, retail and construction, including US GAAP and SOX engagements.",
  },
]

// The partners who lead every engagement.
export default function TeamPreview() {
  return (
    <section className="bg-white py-20" aria-labelledby="team-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-8 2xl:max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-ca-purple">Our partners</p>
            <h2 id="team-heading" className="text-3xl font-bold text-ca-darkBlue md:text-4xl">
              Who you&apos;ll work with
            </h2>
          </div>
          <Link href="/about" className="flex items-center gap-1 text-sm font-medium text-ca-purple hover:underline">
            Full profiles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PEOPLE.map((person, index) => (
            <Reveal
              as="article"
              key={person.name}
              delay={index * 120}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-ca-lightGray sm:flex-row"
            >
              <div className="shimmer-bg relative h-72 w-full flex-shrink-0 overflow-hidden sm:h-auto sm:w-48">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="(min-width: 640px) 192px, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <h3 className="text-xl font-bold text-ca-darkBlue">{person.name}</h3>
                <p className="mb-3 text-sm font-medium text-ca-purple">{person.role}</p>
                <div className="mb-3 flex flex-wrap gap-2">
                  {person.credentials.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-gray-700 shadow-sm transition-colors duration-300 group-hover:bg-ca-purple group-hover:text-white"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-gray-600">{person.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
