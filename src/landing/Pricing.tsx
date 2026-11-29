import { Check } from "lucide-react"
import { pricingPlans } from "./data"
import { Reveal, Stagger, StaggerItem } from "./Motion"

export function Pricing() {
  return (
    <section id="pricing" className="section-space bg-[#f4f7f9]">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="pill-brand">Pricing</span>
            <h2 className="mt-4 text-[clamp(1.7rem,3.5vw,2.5rem)] font-extrabold text-[#0f1c2e]">
              Choose the right Nexsyst plan for your organization
            </h2>
            <p className="mt-4 text-base text-[#5c6b7a]">
              Figures below are indicative monthly bands for budgeting. Your proposal is line-itemed
              for modules, users, and implementation.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <StaggerItem key={plan.id}>
              <article
                className={`card-soft card-lift flex h-full flex-col p-6 sm:p-7 ${
                  plan.highlighted
                    ? "border-[#0d9f6e] shadow-[0_28px_60px_-28px_rgba(13,159,110,0.5)] ring-2 ring-[#0d9f6e]/20"
                    : ""
                }`}
              >
                {plan.highlighted ? (
                  <span className="mb-3 inline-flex w-fit rounded-full bg-[rgba(13,159,110,0.12)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b865c]">
                    Most chosen
                  </span>
                ) : (
                  <span className="mb-3 inline-flex h-6" />
                )}
                <h3 className="text-xl font-extrabold text-[#0f1c2e]">{plan.name}</h3>
                <p className="mt-2 text-sm text-[#5c6b7a]">{plan.blurb}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold tracking-tight text-[#0f1c2e]">
                    {plan.price}
                  </span>
                  {plan.period ? <span className="text-sm text-[#5c6b7a]">{plan.period}</span> : null}
                </p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#5c6b7a]">
                  Key features
                </p>
                <ul className="mt-3 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#5c6b7a]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9f6e]" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 ${plan.highlighted ? "btn-brand" : "btn-ghost-ink"}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Request quotation
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
