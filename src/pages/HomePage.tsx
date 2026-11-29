import { Link } from "react-router-dom"
import { Nav } from "../landing/Nav"
import { Hero } from "../landing/Hero"
import { TrustStrip } from "../landing/TrustStrip"
import { Stats } from "../landing/Stats"
import { SolutionCards } from "../landing/SolutionCards"
import { ProductShowcase } from "../landing/ProductShowcase"
import { HowItWorks } from "../landing/HowItWorks"
import { ModulesGrid } from "../landing/ModulesGrid"
import { Features, SolutionsBand } from "../landing/Features"
import { Testimonials } from "../landing/Testimonials"
import { Pricing } from "../landing/Pricing"
import { Faq } from "../landing/Faq"
import { Newsletter } from "../landing/Newsletter"
import { Footer } from "../landing/Footer"
import { StickyCta } from "../landing/StickyCta"
import { SmoothScroll } from "../landing/SmoothScroll"
import { WhatsAppFab } from "../landing/WhatsAppFab"
import { SeoHead, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { faqs } from "../landing/data"
import { resourceArticles } from "../data/resources"

/** Light SaaS landing inspired by Zudona — Nexsyst ERP content. */
export function HomePage() {
  return (
    <div className="min-h-svh bg-white pb-16 text-[#5c6b7a]">
      <SeoHead
        title="Nexsyst | Mid-market ERP for CRM, Purchase & Payroll"
        description="Nexsyst connects CRM, purchase orders, HR, India payroll, and Tally sync in one workspace — so mid-market teams stop losing handoffs in WhatsApp and Excel."
        path="/"
        jsonLd={[orgJsonLd(), faqJsonLd(faqs), {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Nexsyst",
          url: "https://nexsyst.in",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://nexsyst.in/resources?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }]}
      />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Stats />
        <SolutionCards />
        <ProductShowcase />
        <HowItWorks />
        <ModulesGrid />
        <Features />
        <SolutionsBand />
        <Testimonials />
        <Pricing />
        <Faq />
        <section className="section-space bg-white">
          <div className="section-pad mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="pill-brand">Keep reading</span>
              <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.4rem)] font-extrabold text-[#0f1c2e]">
                Resources that answer buyer questions
              </h2>
              <p className="mt-3 text-base text-[#5c6b7a]">
                Long-form guides for dwell time, SEO, and answer engines — not thin landing blurbs.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {resourceArticles.slice(0, 3).map((a) => (
                <Link key={a.slug} to={`/resources/${a.slug}`} className="card-soft card-lift p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0d9f6e]">
                    {a.category} · {a.readMinutes} min
                  </p>
                  <h3 className="mt-2 text-base font-bold text-[#0f1c2e]">{a.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-[#5c6b7a]">{a.answer}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-[#0d9f6e]">
                    Read →
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link to="/resources" className="font-semibold text-[#0d9f6e] hover:underline">
                Browse all resources →
              </Link>
            </p>
          </div>
        </section>
        <Newsletter />
      </main>
      <Footer />
      <StickyCta />
      <WhatsAppFab />
    </div>
  )
}
