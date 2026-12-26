import { Link } from "react-router-dom"
import { Clock3 } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { resourceArticles } from "../data/resources"
import { userGuides } from "../data/userGuides"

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
          <Link to="/resources/what-is-nexsyst" className="font-semibold text-[#0b7a55] hover:underline">
            What is Nexsyst?
          </Link>{" "}
          or pick a topic below.
        </p>
        <Link
          to="/resources/user-guides"
          className="group mx-auto mb-5 flex max-w-[75rem] flex-wrap items-center justify-between gap-x-10 gap-y-4 rounded-lg bg-[#0b4a38] p-6 text-[#d5e8df] sm:p-8"
        >
          <span className="max-w-2xl">
            <span className="block text-2xl font-bold text-white">Already using Nexsyst?</span>
            <span className="mt-2 block leading-relaxed">
              Open the user guides: {userGuides.length} short PDFs with screenshots and steps, from raising a purchase order to
              releasing payslips.
            </span>
          </span>
          <span className="rounded-md bg-white px-5 py-3 font-semibold text-[#0b4a38] group-hover:bg-[#dcece4]">
            Browse user guides
          </span>
        </Link>
        <div className="mx-auto grid max-w-[75rem] gap-5 md:grid-cols-2">
          {resourceArticles.map((a) => (
            <Link
              key={a.slug}
              to={`/resources/${a.slug}`}
              className="card-soft card-lift flex flex-col p-6"
            >
              <div className="flex items-center gap-3 text-sm font-semibold text-[#0b7a55]">
                <span>{a.category}</span>
                <span className="inline-flex items-center gap-1 font-semibold normal-case tracking-normal text-[#5c6b7a]">
                  <Clock3 className="h-3.5 w-3.5" />
                  {a.readMinutes} min read
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-[#0f1c2e]">{a.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5c6b7a]">{a.description}</p>
              <p className="mt-4 line-clamp-2 text-sm text-[#0f1c2e]/80">
                <strong>Answer:</strong> {a.answer}
              </p>
              <span className="mt-4 text-sm font-semibold text-[#0b7a55]">Read article →</span>
            </Link>
          ))}
        </div>
      </div>
    </ContentShell>
  )
}
