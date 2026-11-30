import { Building2, Cpu, Factory, HeartPulse, ShoppingBag, Briefcase } from "lucide-react"
import Reveal from "@/components/motion/Reveal"

const INDUSTRIES = [
  { icon: Factory, name: "Manufacturing", work: "Inventory and costing, GST on inputs and job work, statutory and tax audits." },
  { icon: Building2, name: "Real estate & construction", work: "GST on works contracts, TDS on property, project accounting and audits." },
  { icon: Cpu, name: "IT & software", work: "Export of services and LUTs, GST refunds, startup incorporation and ESOP compliance." },
  { icon: Briefcase, name: "Professional services", work: "Partnership and LLP compliance, income tax planning and bookkeeping." },
  { icon: HeartPulse, name: "Healthcare", work: "Audit and internal controls, GST exemptions and compliance reviews." },
  { icon: ShoppingBag, name: "Retail & trading", work: "GST returns and reconciliations, e-way bills and periodic MIS reporting." },
]

// Sectors the partners have worked in, with the issues that typically come up.
export default function IndustriesSection() {
  return (
    <section className="bg-ca-darkBlue py-20 text-white" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-8 2xl:max-w-7xl">
        <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-ca-orange">Industries</p>
        <h2 id="industries-heading" className="mb-10 text-3xl font-bold md:text-4xl">
          Sectors we work with
        </h2>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map(({ icon: Icon, name, work }, index) => (
            <Reveal
              as="li"
              key={name}
              delay={(index % 3) * 100}
              className="group relative overflow-hidden bg-ca-darkBlue p-6 transition-colors duration-500 hover:bg-[#151b3a]"
            >
              <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ca-orange/0 blur-2xl transition-colors duration-500 group-hover:bg-ca-orange/20" />
              <Icon className="relative mb-4 h-7 w-7 text-ca-orange transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:scale-110" />
              <h3 className="relative mb-2 text-lg font-semibold">{name}</h3>
              <p className="relative text-sm leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white/90">
                {work}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
