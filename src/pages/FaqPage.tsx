import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { siteFaqs } from "../data/sitePages"
import { easeOut } from "../landing/Motion"

export function FaqPage() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()

  return (
    <ContentShell crumbs={[{ label: "FAQ" }]}>
      <SeoHead
        title="Nexsyst FAQ | Pricing, modules, payroll & Tally"
        description="Answers to common Nexsyst questions: quotations, module pilots, Indian payroll, Tally sync, onboarding, and how mid-market ERP rollouts work."
        path="/faq"
        jsonLd={[orgJsonLd(), faqJsonLd(siteFaqs), breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])]}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions buyers ask before signing"
        lead="Straight answers for quotations, modules, India payroll, and Tally — written for both humans and answer engines."
      />
      <div className="section-pad section-space">
        <p className="mx-auto mb-8 max-w-3xl text-base text-[#5c6b7a]">
          <strong className="text-[#0f1c2e]">Looking for long-form guides?</strong> Visit{" "}
          <Link to="/resources" className="font-semibold text-[#0d9f6e] hover:underline">
            Resources
          </Link>{" "}
          for CRM handoffs, payroll checklists, and implementation roadmaps.
        </p>
        <div className="mx-auto max-w-3xl divide-y divide-[rgba(15,28,46,0.08)] overflow-hidden rounded-2xl border border-[rgba(15,28,46,0.08)] bg-white shadow-[0_16px_40px_-28px_rgba(15,28,46,0.3)]">
          {siteFaqs.map((item, i) => {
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
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm">
          Still unsure?{" "}
          <Link to="/contact" className="font-semibold text-[#0d9f6e] hover:underline">
            Contact Nexsyst
          </Link>
          .
        </p>
      </div>
    </ContentShell>
  )
}
