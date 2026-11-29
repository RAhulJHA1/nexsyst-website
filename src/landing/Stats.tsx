import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"
import { stats, whyChoose } from "./data"
import { Reveal, Stagger, StaggerItem } from "./Motion"
import {
  Building2,
  Clock3,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react"

const whyIcons: LucideIcon[] = [Layers, Building2, Workflow, ShieldCheck, Clock3, Sparkles]

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!active) return
    if (reduce) {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration, reduce])

  return value
}

function StatCard({
  value,
  suffix,
  label,
  active,
}: {
  value: number
  suffix: string
  label: string
  active: boolean
}) {
  const n = useCountUp(value, active)
  return (
    <div className="card-soft card-lift relative overflow-hidden px-5 py-6">
      <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-[#0d9f6e]/08" />
      <p className="relative text-3xl font-extrabold tracking-tight text-[#0f1c2e] sm:text-4xl">
        {n}
        <span className="text-[#0d9f6e]">{suffix}</span>
      </p>
      <p className="relative mt-1.5 text-sm font-medium text-[#5c6b7a]">{label}</p>
    </div>
  )
}

export function Stats() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <>
      <section id="stats" ref={ref} className="relative z-10 bg-white pb-6 pt-4">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="pill-brand">Trusted by growing teams</span>
              <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e]">
                Built for mid-market companies that need control
              </h2>
            </div>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label}>
                <StatCard value={s.value} suffix={s.suffix} label={s.label} active={inView} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-space mesh-soft">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="pill-brand">+ Why choose Nexsyst</span>
              <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold text-[#0f1c2e]">
                Built for operators like you
              </h2>
              <p className="mt-3 text-base text-[#5c6b7a]">
                Powerful features with day-to-day simplicity — so you run the business, not the
                software.
              </p>
            </div>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, i) => {
              const Icon = whyIcons[i] ?? Sparkles
              return (
                <StaggerItem key={item.title}>
                  <article className="card-soft card-lift flex h-full flex-col items-center p-7 text-center">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${item.tint}`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-[#0f1c2e]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">{item.body}</p>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>
    </>
  )
}
