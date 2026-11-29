import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { erpModules } from "../data/erp"
import { Reveal, Stagger, StaggerItem } from "./Motion"

export function ModulesGrid() {
  return (
    <section id="modules" className="section-space bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="pill-brand">Modules</span>
            <h2 className="mt-4 text-[clamp(1.7rem,3.5vw,2.5rem)] font-extrabold text-[#0f1c2e]">
              One software, tuned for how your teams actually work
            </h2>
            <p className="mt-4 text-base text-[#5c6b7a]">
              Choose the modules you need at rollout — CRM, purchase, payroll, and more each have
              their own deep-dive page.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {erpModules.map((mod) => {
            const Icon = mod.icon
            return (
              <StaggerItem key={mod.id}>
                <Link
                  to={`/modules/${mod.id}`}
                  className="card-soft card-lift group flex h-full flex-col p-5"
                >
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ background: mod.accent }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 flex items-center gap-2 text-lg font-bold text-[#0f1c2e]">
                    {mod.name}
                    <ArrowUpRight className="h-4 w-4 text-[#0d9f6e] opacity-0 transition group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0d9f6e]">
                    {mod.short}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">{mod.description}</p>
                  <span className="mt-4 text-sm font-semibold text-[#0d9f6e]">Explore module →</span>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
