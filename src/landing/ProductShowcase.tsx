import { ArrowRight } from "lucide-react"
import { Reveal } from "./Motion"

const shots = [
  { src: "/product/crm-pipeline.jpg", label: "CRM pipeline", caption: "Deals & activities" },
  { src: "/product/purchase-orders.jpg", label: "Purchase orders", caption: "Approvals & receiving" },
  { src: "/product/payroll-run.jpg", label: "Payroll run", caption: "Statutory-ready salary" },
]

export function ProductShowcase() {
  return (
    <section className="section-space mesh-soft overflow-hidden">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="pill-brand">Product tour</span>
              <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e]">
                See the workspace teams use every Tuesday
              </h2>
              <p className="mt-3 text-base text-[#5c6b7a]">
                Real product surfaces — not mock wireframes — for CRM, purchase, and payroll.
              </p>
            </div>
            <a href="#features" className="btn-brand">
              Explore features
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal>
            <div className="card-soft overflow-hidden shadow-[0_40px_80px_-40px_rgba(15,28,46,0.45)]">
              <div className="flex items-center gap-2 border-b border-[rgba(15,28,46,0.08)] bg-[#f4f7f9] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs font-medium text-[#5c6b7a]">CRM · Pipeline board</span>
              </div>
              <img
                src="/product/crm-pipeline.jpg"
                alt="CRM pipeline"
                className="aspect-[16/10] w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {shots.slice(1).map((s, i) => (
              <Reveal key={s.src} delay={0.1 + i * 0.08}>
                <article className="card-soft card-lift overflow-hidden">
                  <img
                    src={s.src}
                    alt={s.label}
                    className="aspect-[16/10] w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="p-4">
                    <p className="text-sm font-bold text-[#0f1c2e]">{s.label}</p>
                    <p className="text-xs text-[#5c6b7a]">{s.caption}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
