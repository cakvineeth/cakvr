import Link from "next/link"
import { ArrowRight, Calculator, Landmark } from "lucide-react"
import Reveal from "@/components/motion/Reveal"

// Free calculators from the Knowledge Center.
export default function ToolsPromo() {
  return (
    <section className="bg-white py-16" aria-label="Calculators">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 xl:px-8 2xl:max-w-7xl">
        <Reveal className="md:col-span-2">
        <Link
          href="/ca-tools/tax-calculator"
          className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-ca-purple to-ca-darkBlue p-8 text-white"
        >
          <span className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ca-orange/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />
          <Calculator className="relative mb-4 h-8 w-8 animate-float text-ca-orange" />
          <h2 className="mb-2 text-2xl font-bold">Old regime or new: which saves you more?</h2>
          <p className="mb-6 max-w-lg text-white/80">
            Compare your income tax under both regimes for AY 2026-27 and 2027-28, with a slab-wise breakup.
          </p>
          <span className="inline-flex items-center gap-1 font-semibold text-ca-orange">
            Open tax calculator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        </Reveal>
        <Reveal delay={120}>
        <Link
          href="/ca-tools/emi-calculator"
          className="card-lift group flex h-full flex-col rounded-2xl border border-gray-200 p-8 hover:border-ca-purple/40"
        >
          <Landmark className="mb-4 h-8 w-8 text-ca-purple transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
          <h2 className="mb-2 text-xl font-bold text-ca-darkBlue">EMI calculator</h2>
          <p className="mb-6 text-gray-600">Work out monthly instalments and total interest on a loan.</p>
          <span className="inline-flex items-center gap-1 font-semibold text-ca-purple">
            Calculate EMI <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        </Reveal>
      </div>
    </section>
  )
}
