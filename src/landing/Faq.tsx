import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { faqs } from "./data"
import { Reveal, easeOut } from "./Motion"

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="section-space bg-white">
      <div className="section-pad mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <span className="pill-brand">FAQ</span>
            <h2 className="mt-4 text-[clamp(1.7rem,3.5vw,2.5rem)] font-extrabold text-[#0f1c2e]">
              Questions buyers ask before signing
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 divide-y divide-[rgba(15,28,46,0.08)] overflow-hidden rounded-2xl border border-[rgba(15,28,46,0.08)] bg-white shadow-[0_16px_40px_-28px_rgba(15,28,46,0.3)]">
            {faqs.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="text-sm font-semibold text-[#0f1c2e] sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`mt-0.5 h-5 w-5 shrink-0 text-[#0d9f6e] transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: easeOut }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#5c6b7a] sm:px-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
