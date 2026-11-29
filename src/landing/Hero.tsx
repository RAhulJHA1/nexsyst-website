import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Check,
  ClipboardList,
  IndianRupee,
  Play,
  Timer,
  type LucideIcon,
} from "lucide-react"
import { brand, heroMetrics } from "./data"
import { easeOut } from "./Motion"

const HERO_SLIDES = [
  {
    id: "ops",
    image:
      "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1920&q=80",
    badge: "Built for mid-market CRM, purchase & payroll",
    titleLead: "Modern ERP operations",
    titleAccent: "Made Easy",
    body: "Manage leads, purchase orders, attendance, payroll, and Tally handoffs in one Nexsyst workspace — so Tuesday stops living in WhatsApp threads.",
  },
  {
    id: "teams",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1920&q=80",
    badge: "One workspace for every department",
    titleLead: "Sales, purchase & payroll",
    titleAccent: "In Sync",
    body: "Give every team the same system of record — pipeline clarity, faster PO approvals, and month-end payroll without rebuilding Excel.",
  },
]

const metricIcons: Record<(typeof heroMetrics)[number]["icon"], LucideIcon> = {
  pipeline: IndianRupee,
  cycle: Timer,
  payroll: ClipboardList,
}

const floatClass = ["float-y", "float-y-delay", "float-y-delay-2"] as const

export function Hero() {
  const reduce = useReducedMotion()
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length)
    }, 7000)
    return () => window.clearInterval(t)
  }, [reduce])

  const current = HERO_SLIDES[slide]!

  return (
    <header
      id="top"
      className="relative isolate flex min-h-[min(100svh,920px)] items-center overflow-hidden pt-[5.5rem] sm:pt-[7.25rem]"
    >
      {HERO_SLIDES.map((s, i) => (
        <img
          key={s.id}
          src={s.image}
          alt=""
          className={`absolute inset-0 h-full w-full scale-105 object-cover transition-all duration-[1200ms] ${
            i === slide ? "opacity-100" : "opacity-0"
          }`}
          decoding="async"
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}
      {/* Lighter, warmer overlay — Zudona-like photo visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1c2e]/78 via-[#0f1c2e]/45 to-[#0d9f6e]/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c2e]/90 via-[#0f1c2e]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent" />

      {/* Ambient glow orbs */}
      <div
        className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-[#0d9f6e]/25 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-10 top-24 h-64 w-64 rounded-full bg-sky-400/20 blur-[90px]"
        aria-hidden
      />

      <div className="section-pad relative z-10 mx-auto grid w-full max-w-6xl gap-12 pb-28 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pb-36 lg:pt-10">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="mb-5"
          >
            <img
              src="/nexsyst-logo.png?v=7"
              alt={brand.name}
              width={372}
              height={135}
              className="h-12 w-auto max-w-[min(100%,260px)] object-contain object-left drop-shadow-lg sm:h-14"
              decoding="async"
              fetchPriority="high"
            />
          </motion.div>

          <motion.span
            key={`badge-${current.id}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3dcea0]" />
            {current.badge}
          </motion.span>

          <motion.h1
            key={`title-${current.id}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: easeOut }}
            className="mt-6 text-[clamp(2.35rem,5.2vw,3.85rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white text-balance drop-shadow-sm"
          >
            {current.titleLead}{" "}
            <span className="relative inline-block text-[#3dcea0]">
              {current.titleAccent}
              <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-[#3dcea0]/45" />
            </span>
          </motion.h1>

          <motion.p
            key={`body-${current.id}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: easeOut }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg"
          >
            {current.body}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: easeOut }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#pricing"
              className="btn-brand text-base"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
            >
              Get quotation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="btn-ghost text-base"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
            >
              <Play className="h-4 w-4 fill-current" />
              Explore features
            </a>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24, ease: easeOut }}
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80"
          >
            {["Scoped discovery call", "Module-mix quotation", "No credit card"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3dcea0]/2">
                  <Check className="h-3 w-3 text-[#3dcea0]" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Layered product + floating metrics */}
        <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:justify-self-end">
          <div
            className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-[#0d9f6e]/30 blur-3xl"
            aria-hidden
          />

          {/* Browser chrome product frame */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
            className="relative overflow-hidden rounded-2xl border border-white/30 bg-white/95 shadow-[0_40px_80px_-20px_rgba(15,28,46,0.65)] backdrop-blur"
          >
            <div className="flex items-center gap-2 border-b border-[rgba(15,28,46,0.08)] bg-[#f4f7f9] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-[10px] font-medium text-[#5c6b7a]">
                app.nexsyst.in / workspace
              </span>
            </div>
            <img
              src="/product/apps-home.jpg"
              alt="Nexsyst apps home"
              className="aspect-[16/10] w-full object-cover object-top"
              loading="eager"
            />
          </motion.div>

          {/* Floating metric cards over product */}
          <div className="absolute -bottom-6 left-0 right-0 space-y-2.5 px-3 sm:-bottom-8 sm:px-0 lg:-right-4 lg:left-auto lg:w-[min(100%,280px)] lg:space-y-3">
            {heroMetrics.map((m, i) => {
              const Icon = metricIcons[m.icon]
              return (
                <motion.article
                  key={m.label}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.1, ease: easeOut }}
                  className={`card-soft flex items-center gap-3 border-white/80 bg-white/95 p-3.5 shadow-[0_20px_40px_-18px_rgba(15,28,46,0.55)] backdrop-blur-md sm:p-4 ${
                    !reduce ? floatClass[i] : ""
                  } ${i === 1 ? "lg:-translate-x-6" : i === 2 ? "lg:-translate-x-2" : "lg:translate-x-2"}`}
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#12b37c] to-[#0b865c] text-white shadow-[0_10px_20px_-8px_rgba(13,159,110,0.9)]">
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-lg font-extrabold tracking-tight text-[#0f1c2e] sm:text-xl">
                      {m.value}
                    </p>
                    <p className="truncate text-xs font-semibold text-[#0f1c2e]/80 sm:text-sm">
                      {m.label}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === slide ? "w-8 bg-white shadow-md" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
            onClick={() => setSlide(i)}
          />
        ))}
      </div>

      <p className="sr-only">
        Contact {brand.name} at {brand.phone}
      </p>
    </header>
  )
}
