import { Link } from "react-router-dom"
import { Nav } from "../landing/Nav"
import { Hero } from "../landing/Hero"
import { Film, FILM } from "../landing/Film"
import { DocumentFlow } from "../landing/DocumentFlow"
import { ModulesGrid } from "../landing/ModulesGrid"
import { GrowthBand } from "../landing/GrowthBand"
import { Stats } from "../landing/Stats"
import { HowItWorks } from "../landing/HowItWorks"
import { Testimonials } from "../landing/Testimonials"
import { Pricing } from "../landing/Pricing"
import { Faq } from "../landing/Faq"
import { ContactBand } from "../landing/ContactBand"
import { Footer } from "../landing/Footer"
import { SmoothScroll } from "../landing/SmoothScroll"
import { WhatsAppFab } from "../landing/WhatsAppFab"
import { SeoHead, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { faqs } from "../landing/data"
import { resourceArticles } from "../data/resources"

const jsonLd = [
  orgJsonLd(),
  faqJsonLd(faqs),
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Nexsyst",
    url: "https://nexsyst.in",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://nexsyst.in/resources?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Nexsyst document flow: one order from enquiry to invoice",
    description:
      "One sample order moves through eight documents in Nexsyst: enquiry, quotation, work order, material indent, purchase order, goods receipt, dispatch and invoice.",
    thumbnailUrl: `https://nexsyst.in${FILM.poster}`,
    contentUrl: `https://nexsyst.in${FILM.mp4}`,
    uploadDate: "2026-12-26",
    duration: "PT45S",
  },
]

export function HomePage() {
  return (
    <div className="min-h-svh bg-white text-[#4b5a55]">
      <SeoHead
        title="Nexsyst | Mid-market ERP for CRM, Purchase & Payroll"
        description="Nexsyst connects CRM, purchase orders, HR, India payroll, and Tally sync in one workspace — so mid-market teams stop losing handoffs in WhatsApp and Excel."
        path="/"
        jsonLd={jsonLd}
      />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Film>
          <p className="film-more">
            <Link to="/document-flow#full-process">Watch the full process in the app, screen by screen</Link>
          </p>
        </Film>
        <DocumentFlow />
        <GrowthBand />
        <Stats />
        <ModulesGrid />
        <Testimonials />
        <HowItWorks />
        <Pricing />
        <Faq />
        <section className="section-space mesh-soft">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h-section">Guides for buyers</h2>
              <Link to="/resources" className="font-semibold text-[#0b7a55] hover:underline">
                All guides
              </Link>
            </div>
            <ul className="guides">
              {resourceArticles.slice(0, 3).map((a) => (
                <li key={a.slug}>
                  <Link to={`/resources/${a.slug}`}>
                    <h3>{a.title}</h3>
                    <p>{a.answer}</p>
                    <span>{a.readMinutes} min read</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <ContactBand />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
