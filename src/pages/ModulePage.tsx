import { Link, Navigate, useParams } from "react-router-dom"
import { ContentShell } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { appShots, moduleShot } from "../data/appShots"
import { erpModules } from "../data/erp"
import { moduleContent } from "../data/moduleContent"
import { filmSeconds } from "../data/moduleFilms"
import { ContactBand } from "../landing/ContactBand"
import { FilmSteps, ModuleFilm, moduleFilmSrc } from "../landing/ModuleFilm"
import "../landing/guide.css"
import "../landing/product.css"

export function ModulePage() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const mod = erpModules.find((m) => m.id === moduleId)
  const content = mod && moduleContent[mod.id]
  if (!mod || !content) return <Navigate to="/products" replace />

  const Icon = mod.icon
  const shot = appShots[moduleShot[mod.id] ?? "apps"]
  const film = moduleFilmSrc(mod.id)

  return (
    <ContentShell crumbs={[{ label: "Products", to: "/products" }, { label: mod.name }]}>
      <SeoHead
        title={`${mod.name}: ${content.headline} | Nexsyst`}
        description={content.lead}
        path={`/modules/${mod.id}`}
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: mod.name, path: `/modules/${mod.id}` },
          ]),
          faqJsonLd(content.faqs),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: `Nexsyst ${mod.name}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: content.lead,
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: `Nexsyst ${mod.name}, step by step`,
            description: content.lead,
            thumbnailUrl: `https://nexsyst.in${film.poster}`,
            contentUrl: `https://nexsyst.in${film.mp4}`,
            uploadDate: "2026-12-26",
            duration: `PT${filmSeconds(mod.id)}S`,
          },
        ]}
      />

      <header className="product-hero">
        <div className="wrap product-hero-grid">
          <div>
            <p className="product-name">
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              {mod.name}
            </p>
            <h1>{content.headline}</h1>
            <p>{content.lead}</p>
            <div className="product-actions">
              <a href="#contact" className="btn-brand">
                Get a quotation
              </a>
              <a href="#how" className="btn-ghost-ink">
                See how it works
              </a>
            </div>
          </div>
          <ModuleFilm id={mod.id} name={mod.name} />
        </div>
      </header>

      <section className="section-space money" aria-labelledby="money-title">
        <div className="wrap">
          <h2 id="money-title" className="h-section">
            What it does for your money
          </h2>
          <ul className="money-list">
            {content.money.map((m) => (
              <li key={m.title}>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link to="/business-growth">Estimate the effect with your own numbers</Link>
          </p>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="change-title">
        <div className="wrap">
          <h2 id="change-title" className="h-section">
            What changes in daily work
          </h2>
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Without it</th>
                <th scope="col">With {mod.name}</th>
              </tr>
            </thead>
            <tbody>
              {content.changes.map((c) => (
                <tr key={c.before}>
                  <td data-label="Without it">{c.before}</td>
                  <td data-label={`With ${mod.name}`}>{c.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="how" className="section-space scroll-mt-16 bg-[#eef4f1]" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h-section">
            How it works
          </h2>
          <ol className="steps steps-4">
            {content.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="video-steps-title">
        <div className="wrap">
          <h2 id="video-steps-title" className="h-section">
            The steps in the video
          </h2>
          <FilmSteps id={mod.id} />
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="features-title">
        <div className="wrap">
          <h2 id="features-title" className="h-section">
            What is included
          </h2>
          <ul className="feature-list">
            {content.features.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ul>
          <div className="split mt-14">
            <div>
              <h2 className="h-section">Who gains from it</h2>
              <dl className="role-list">
                {content.roles.map((x) => (
                  <div key={x.who}>
                    <dt>{x.who}</dt>
                    <dd>{x.gets}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="guide-shot">
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
              <figcaption>{shot.title} in Nexsyst, with sample data.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#eef4f1]" aria-labelledby="works-title">
        <div className="wrap">
          <h2 id="works-title" className="h-section">
            Works well with
          </h2>
          <ul className="next-list">
            {content.works.map((x) => {
              const other = erpModules.find((m) => m.id === x.id)
              if (!other) return null
              const OtherIcon = other.icon
              return (
                <li key={x.id}>
                  <Link to={`/modules/${x.id}`}>
                    <OtherIcon className="h-6 w-6 shrink-0 text-[#0b7a55]" strokeWidth={1.75} aria-hidden />
                    <span>
                      <strong>{other.name}</strong>
                      {x.why}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 id="faq-title" className="h-section">
            Questions about {mod.name}
          </h2>
          <dl className="guide-faq">
            {content.faqs.map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand key={mod.id} moduleName={mod.name} />
    </ContentShell>
  )
}
