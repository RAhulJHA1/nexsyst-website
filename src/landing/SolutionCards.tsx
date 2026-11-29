import { Link } from "react-router-dom"
import { Check } from "lucide-react"
import { solutionCards } from "./data"
import { Reveal, Stagger, StaggerItem } from "./Motion"

/** Large dual cards with imagery — Zudona “PG / School” layout adapted for ERP. */
export function SolutionCards() {
  return (
    <section id="solutions" className="section-space bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="pill-brand">Solutions</span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e] text-balance">
              One software, tuned for how your teams actually work
            </h2>
            <p className="mt-4 text-base text-[#5c6b7a]">
              Start with the suite that hurts most — then expand without changing systems.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
          {solutionCards.map((card) => (
            <StaggerItem key={card.id}>
              <article
                className={`card-soft card-lift flex h-full flex-col overflow-hidden bg-gradient-to-b ${card.tint}`}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={card.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1c2e]/50 to-transparent" />
                  <span
                    className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
                    style={{ background: card.accent }}
                  >
                    {card.eyebrow}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl font-extrabold text-[#0f1c2e]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">{card.blurb}</p>
                  <ul className="mt-5 space-y-2.5">
                    {card.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-[#0f1c2e]">
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                          style={{ background: card.accent }}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={card.href}
                    className="mt-6 inline-flex text-sm font-bold hover:underline"
                    style={{ color: card.accent }}
                  >
                    {card.cta}
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
