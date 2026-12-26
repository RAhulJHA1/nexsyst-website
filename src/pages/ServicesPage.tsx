import { Link } from "react-router-dom"
import { ContentShell, PageHero, Prose } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { servicesContent } from "../data/sitePages"
import { brand } from "../landing/data"

export function ServicesPage() {
  return (
    <ContentShell crumbs={[{ label: "Services" }]}>
      <SeoHead
        title="Nexsyst Services | Implementation, training & Tally advisory"
        description="Nexsyst services: discovery & quotation, phased implementation, training, Tally bridge advisory, and ongoing support for mid-market ERP rollouts."
        path="/services"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Nexsyst ERP implementation services",
            provider: { "@type": "Organization", name: "Nexsyst" },
            areaServed: "IN",
            description:
              "Phased ERP discovery, implementation, training, and Tally advisory for mid-market teams.",
          },
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Implementation that starts where it hurts"
        lead="Scoped discovery, phased pilots, training, and support — so Nexsyst goes live without a multi-year freeze."
      />
      <div className="section-pad section-space">
        <Prose>
          <p>
            <strong>Direct answer:</strong> Nexsyst services cover quotation scoping,
            configuration, pilot training, optional Tally bridging, and ongoing support/AMC —
            delivered as a phased roadmap, not a big-bang cutover.
          </p>
        </Prose>
        <div className="mx-auto mt-10 grid max-w-[75rem] gap-4 sm:grid-cols-2">
          {servicesContent.map((s) => (
            <article key={s.title} className="card-soft card-lift p-6">
              <h2 className="text-lg font-bold text-[#0f1c2e]">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">{s.body}</p>
            </article>
          ))}
        </div>
        <Prose>
          <h2>Next step</h2>
          <p>
            Read the{" "}
            <Link to="/resources/erp-implementation-roadmap">ERP implementation roadmap</Link>,
            browse <Link to="/products">products</Link>, or{" "}
            <Link to="/contact">contact sales</Link> at {brand.email}
            {brand.phone ? (
              <>
                {" "}
                / {brand.phone}
              </>
            ) : null}
            .
          </p>
        </Prose>
      </div>
    </ContentShell>
  )
}
