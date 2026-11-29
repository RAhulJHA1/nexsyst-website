import { Link } from "react-router-dom"
import { Clock3 } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { resourceArticles } from "../data/resources"

export function ResourcesHubPage() {
  return (
    <ContentShell crumbs={[{ label: "Resources" }]}>
      <SeoHead
        title="Nexsyst Resources | ERP guides for mid-market India"
        description="Long-form Nexsyst guides: what is Nexsyst, CRM-to-purchase handoffs, India payroll checklist, Tally integration, and ERP implementation roadmaps."
        path="/resources"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Nexsyst Resources",
            url: "https://nexsyst.in/resources",
          },
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title="Guides worth reading — built for buyers and answer engines"
        lead="Deep articles that explain Nexsyst, handoffs, India payroll, Tally, and implementation — so visitors stay, learn, and share."
      />
      <div className="section-pad section-space">
        <p className="mx-auto mb-10 max-w-3xl text-base text-[#5c6b7a]">
          <strong className="text-[#0f1c2e]">Direct answer:</strong> Nexsyst Resources are
          educational articles for mid-market ERP buyers. Start with{" "}
          <Link to="/resources/what-is-nexsyst" className="font-semibold text-[#0d9f6e] hover:underline">
            What is Nexsyst?
          </Link>{" "}
          or pick a topic below.
        </p>
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {resourceArticles.map((a) => (
            <Link
              key={a.slug}
              to={`/resources/${a.slug}`}
              className="card-soft card-lift flex flex-col p-6"
            >
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0d9f6e]">
                <span>{a.category}</span>
                <span className="inline-flex items-center gap-1 font-semibold normal-case tracking-normal text-[#5c6b7a]">
                  <Clock3 className="h-3.5 w-3.5" />
                  {a.readMinutes} min read
                </span>
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-[#0f1c2e]">{a.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5c6b7a]">{a.description}</p>
              <p className="mt-4 line-clamp-2 text-sm text-[#0f1c2e]/80">
                <strong>Answer:</strong> {a.answer}
              </p>
              <span className="mt-4 text-sm font-semibold text-[#0d9f6e]">Read article →</span>
            </Link>
          ))}
        </div>
      </div>
    </ContentShell>
  )
}
