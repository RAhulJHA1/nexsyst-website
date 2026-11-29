import { Link } from "react-router-dom"
import { ContentShell, PageHero, Prose } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { aboutContent } from "../data/sitePages"
import { brand } from "../landing/data"

export function AboutPage() {
  return (
    <ContentShell crumbs={[{ label: "About" }]}>
      <SeoHead
        title="About Nexsyst | Mid-market ERP for CRM, purchase & payroll"
        description={aboutContent.lead}
        path="/about"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: aboutContent.title,
            description: aboutContent.answer,
            url: "https://nexsyst.in/about",
          },
        ]}
      />
      <PageHero eyebrow="Company" title={aboutContent.title} lead={aboutContent.lead} />
      <div className="section-pad section-space">
        <Prose>
          <p>
            <strong>Direct answer:</strong> {aboutContent.answer}
          </p>
          {aboutContent.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <h2>Talk to us</h2>
          <p>
            Email{" "}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            {brand.phone ? (
              <>
                {" "}
                or call <a href={brand.phoneHref}>{brand.phone}</a>
              </>
            ) : null}
            . Prefer a form? Visit{" "}
            <Link to="/contact">Contact</Link> or browse{" "}
            <Link to="/products">Products</Link> and{" "}
            <Link to="/resources">Resources</Link>.
          </p>
        </Prose>
      </div>
    </ContentShell>
  )
}
