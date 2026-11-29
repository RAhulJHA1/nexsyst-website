import { Link } from "react-router-dom"
import type { ReactNode } from "react"
import { Nav } from "../landing/Nav"
import { Footer } from "../landing/Footer"
import { StickyCta } from "../landing/StickyCta"
import { WhatsAppFab } from "../landing/WhatsAppFab"
import { SmoothScroll } from "../landing/SmoothScroll"

export function ContentShell({
  children,
  crumbs,
}: {
  children: ReactNode
  crumbs?: { label: string; to?: string }[]
}) {
  return (
    <div className="min-h-svh bg-white pb-16 text-[#5c6b7a]">
      <SmoothScroll />
      <Nav />
      <div className="pt-[5.5rem] sm:pt-[7.25rem]">
        {crumbs && crumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="section-pad mx-auto max-w-6xl border-b border-[rgba(15,28,46,0.06)] py-3 text-sm"
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-[#5c6b7a]">
              <li>
                <Link to="/" className="font-medium text-[#0d9f6e] hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="inline-flex items-center gap-1.5">
                  <span aria-hidden>/</span>
                  {c.to ? (
                    <Link to={c.to} className="font-medium text-[#0d9f6e] hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-[#0f1c2e]">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <main>{children}</main>
      </div>
      <Footer />
      <StickyCta />
      <WhatsAppFab />
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead: string
}) {
  return (
    <header className="border-b border-[rgba(15,28,46,0.06)] bg-[#f4f7f9]">
      <div className="section-pad mx-auto max-w-6xl py-12 sm:py-16">
        <p className="pill-brand">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(1.85rem,4vw,2.85rem)] font-extrabold tracking-tight text-[#0f1c2e] text-balance">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c6b7a] sm:text-lg">{lead}</p>
      </div>
    </header>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-nexsyst mx-auto max-w-3xl space-y-5 text-[15px] leading-relaxed text-[#5c6b7a] sm:text-base [&_a]:font-semibold [&_a]:text-[#0d9f6e] [&_a]:underline-offset-2 hover:[&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#0f1c2e] [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0f1c2e] [&_li]:ml-5 [&_li]:list-disc [&_p]:text-[#5c6b7a] [&_strong]:text-[#0f1c2e] [&_ul]:space-y-1.5">
      {children}
    </div>
  )
}
