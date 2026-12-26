import { Link } from "react-router-dom"
import { Check } from "lucide-react"
import { pricingPlans } from "./data"
import { Reveal, Stagger, StaggerItem } from "./Motion"

export function Pricing() {
  return (
    <section id="pricing" className="section-space bg-[#eef4f1]">
      <div className="wrap">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section mx-auto">
              Plans to budget with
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
                    ? "border-[#0d9f6e] ring-2 ring-[#0b7a55]"
                    : ""
                }`}
              >
                {plan.highlighted ? (
                  <span className="mb-3 inline-flex w-fit text-sm font-semibold text-[#0b865c]">
                    Most chosen
                  </span>
                ) : (
                  <span className="mb-3 inline-flex h-6" />
                )}
                <h3 className="text-xl font-bold text-[#0f1c2e]">{plan.name}</h3>
                <p className="mt-2 text-sm text-[#5c6b7a]">{plan.blurb}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight text-[#0f1c2e]">
                    {plan.price}
                  </span>
                  {plan.period ? <span className="text-sm text-[#5c6b7a]">{plan.period}</span> : null}
                </p>
                <ul className="mt-3 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#5c6b7a]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0b7a55]" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact"
                  className={`mt-8 ${plan.highlighted ? "btn-brand" : "btn-ghost-ink"}`}
                  >
                  Request quotation
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
