import { Quote } from "lucide-react"
import { testimonials } from "./data"
import { Reveal, Stagger, StaggerItem } from "./Motion"

export function Testimonials() {
  return (
    <section className="section-space mesh-soft">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="pill-brand">Customer voice</span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e]">
              Trusted to run mid-market ops, day to day
            </h2>
          </div>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.quote}>
              <article className="card-soft card-lift flex h-full flex-col p-6">
                <Quote className="h-8 w-8 text-[#0d9f6e]/35" />
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#0f1c2e]/85">
                  “{t.quote}”
                </p>
                <div className="mt-6 border-t border-[rgba(15,28,46,0.08)] pt-4">
                  <p className="text-sm font-bold text-[#0f1c2e]">{t.name}</p>
                  <p className="text-xs text-[#5c6b7a]">{t.role}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
