import { Link, Navigate, useParams } from "react-router-dom"
import { Clock3 } from "lucide-react"
import { ContentShell, PageHero, Prose } from "../components/ContentShell"
import {
  SeoHead,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  orgJsonLd,
} from "../components/SeoHead"
import { getResource, resourceArticles } from "../data/resources"

export function ResourceArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getResource(slug) : undefined
  if (!article) return <Navigate to="/resources" replace />

  const related = article.relatedSlugs
    .map((s) => resourceArticles.find((a) => a.slug === s))
    .filter(Boolean)

  return (
    <ContentShell
      crumbs={[
        { label: "Resources", to: "/resources" },
        { label: article.title },
      ]}
    >
      <SeoHead
        title={`${article.title} | Nexsyst`}
        description={article.description}
        path={`/resources/${article.slug}`}
        type="article"
        jsonLd={[
          orgJsonLd(),
          articleJsonLd({
            title: article.title,
            description: article.description,
            path: `/resources/${article.slug}`,
            datePublished: article.datePublished,
          }),
          faqJsonLd(article.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: article.title, path: `/resources/${article.slug}` },
          ]),
        ]}
      />
      <PageHero
        eyebrow={`${article.category} · Resources`}
        title={article.title}
        lead={article.description}
      />
      <div className="section-pad section-space">
        <div className="mx-auto mb-8 flex max-w-3xl flex-wrap items-center gap-4 text-sm text-[#5c6b7a]">
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4 text-[#0d9f6e]" />
            {article.readMinutes} min read
          </span>
          <span>Published {article.datePublished}</span>
        </div>

        <Prose>
          <p className="rounded-2xl border border-[rgba(13,159,110,0.2)] bg-[#0d9f6e]/06 p-4 text-[#0f1c2e]">
            <strong>Answer:</strong> {article.answer}
          </p>

          {article.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.bullets && s.bullets.length > 0 ? (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <h2>FAQ</h2>
          {article.faqs.map((f) => (
            <section key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </section>
          ))}

          <h2>Keep exploring</h2>
          <p>
            Return to <Link to="/resources">all resources</Link>, browse{" "}
            <Link to="/products">products</Link>, or <Link to="/contact">request a quotation</Link>.
          </p>
        </Prose>

        {related.length > 0 ? (
          <aside className="mx-auto mt-14 max-w-3xl">
            <h2 className="text-lg font-extrabold text-[#0f1c2e]">Related reading</h2>
            <div className="mt-4 grid gap-3">
              {related.map(
                (r) =>
                  r && (
                    <Link
                      key={r.slug}
                      to={`/resources/${r.slug}`}
                      className="card-soft card-lift block p-4"
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0d9f6e]">
                        {r.category}
                      </span>
                      <span className="mt-1 block font-bold text-[#0f1c2e]">{r.title}</span>
                      <span className="mt-1 block text-sm text-[#5c6b7a]">{r.description}</span>
                    </Link>
                  ),
              )}
            </div>
          </aside>
        ) : null}
      </div>
    </ContentShell>
  )
}
