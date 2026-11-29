import { CalendarCheck2, MessageSquareQuote, Rocket } from "lucide-react"
import { Reveal, Stagger, StaggerItem } from "./Motion"

const steps = [
  {
    n: "01",
    title: "Share your module mix",
    body: "Tell us users, CRM / purchase / payroll needs, and go-live window.",
    icon: MessageSquareQuote,
    tint: "from-emerald-500 to-teal-600",
  },
  {
    n: "02",
    title: "Get a scoped quotation",
    body: "Line-itemed commercial outline within one business day — no fluff.",
    icon: CalendarCheck2,
    tint: "from-sky-500 to-blue-600",
  },
  {
    n: "03",
    title: "Pilot, then expand",
    body: "Start with two modules that hurt most, then grow the suite with confidence.",
    icon: Rocket,
    tint: "from-violet-500 to-indigo-600",
  },
]

export function HowItWorks() {
  return (
    <section className="section-space bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="pill-brand">Simple path</span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e]">
              From enquiry to go-live in three steps
            </h2>
          </div>
        </Reveal>

        <Stagger className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-[#0d9f6e]/20 via-[#0d9f6e]/50 to-[#0d9f6e]/20 md:block"
            aria-hidden
          />
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <StaggerItem key={s.n}>
                <article className="card-soft card-lift relative z-10 flex h-full flex-col items-center p-7 text-center">
                  <span
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.tint} text-white shadow-lg`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0d9f6e]">
                    Step {s.n}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#0f1c2e]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">{s.body}</p>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
