import { Link } from "react-router-dom"
import { ContentShell } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { appShots } from "../data/appShots"
import { filmSeconds } from "../data/moduleFilms"
import { flowFaqs, orderGuide, payrollGuide, teamViews } from "../data/flowGuide"
import { ContactBand } from "../landing/ContactBand"
import { Film } from "../landing/Film"
import { FilmSteps, ModuleFilm, moduleFilmSrc } from "../landing/ModuleFilm"
import { Paper } from "../landing/Paper"
import { orderFlow, payrollFlow, type FlowDoc, type FlowTrack } from "../landing/flow"
import "../landing/guide.css"
import "../landing/product.css"

const docOf = (track: FlowTrack, id: string): FlowDoc => {
  const doc = track.docs.find((d) => d.id === id)
  if (!doc) throw new Error(`No document "${id}" in flow.ts`)
  return doc
}

export function DocumentFlowPage() {
  return (
    <ContentShell>
      <SeoHead
        title="ERP document flow: enquiry to invoice | Nexsyst"
        description="See how one order moves through Nexsyst: enquiry, quotation, work order, material indent, purchase order, goods receipt, dispatch and Tally invoice, with real app screens."
        path="/document-flow"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Document flow", path: "/document-flow" },
          ]),
          faqJsonLd(flowFaqs),
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Nexsyst full process, from enquiry to collection",
            description: "One order moves through sales, stores, purchase, production and accounts in the Nexsyst app.",
            thumbnailUrl: `https://nexsyst.in${moduleFilmSrc("process").poster}`,
            contentUrl: `https://nexsyst.in${moduleFilmSrc("process").mp4}`,
            uploadDate: "2026-12-26",
            duration: `PT${filmSeconds("process")}S`,
          },
        ]}
      />

      <header className="guide-hero">
        <div className="wrap">
          <h1>Follow one order through eight documents</h1>
          <p>
            From the first enquiry to the Tally invoice: who does each step, what they record and what
            the next team gets. Every screen below is from the Nexsyst app.
          </p>
          <nav aria-label="Documents on this page">
            <ol className="guide-jump">
              {orderFlow.docs.map((d) => (
                <li key={d.id}>
                  <a href={`#${d.id}`}>{d.name}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>
      <Film />

      <section id="full-process" className="section-space scroll-mt-16 bg-[#eef4f1]" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className="h-section">
            Watch the full process in the app
          </h2>
          <p className="lead">
            The same order, screen by screen: from the first enquiry until the money is collected.
          </p>
          <div className="mt-10">
            <ModuleFilm id="process" name="the full process" />
          </div>
          <FilmSteps id="process" />
          <p className="film-more">
            Each module also has its own video. <Link to="/products">Choose a module</Link>
          </p>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="h-section">
            Each step, on screen
          </h2>
          <p className="lead">
            The example is a sample order for four motor control panels, work order WO-3107.
          </p>
          <ol className="guide-steps">
            {orderGuide.map((step, i) => {
              const doc = docOf(orderFlow, step.id)
              return (
                <li key={step.id} id={step.id} className="guide-step">
                  <div className="guide-text">
                    <h3>
                      <span>{i + 1}</span>
                      {doc.name}
                    </h3>
                    <p className="guide-who">{step.who}</p>
                    <p>{step.body}</p>
                    <ul>
                      {step.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className="guide-next">
                      <strong>Next:</strong> {step.next}
                    </p>
                    <Link to={`/modules/${doc.moduleId}`}>See the {doc.module} module</Link>
                  </div>
                  <figure className="guide-shot">
                    <a href={step.shot.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${step.shot.title}`}>
                      <img
                        src={step.shot.src}
                        alt={step.shot.alt}
                        width={step.shot.width}
                        height={step.shot.height}
                        loading="lazy"
                      />
                    </a>
                    <figcaption>{step.shot.title}. Sample data; select the picture to enlarge it.</figcaption>
                  </figure>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="section-space bg-[#eef4f1]" aria-labelledby="teams-title">
        <div className="wrap">
          <h2 id="teams-title" className="h-section">
            What each team can see
          </h2>
          <dl className="guide-teams">
            {teamViews.map((t) => (
              <div key={t.team}>
                <dt>{t.team}</dt>
                <dd>{t.sees}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="payroll" className="section-space bg-white" aria-labelledby="payroll-title">
        <div className="wrap">
          <h2 id="payroll-title" className="h-section">
            Attendance to payslip works the same way
          </h2>
          <p className="lead">
            Four documents, one month. Start the run yourself or let it start on the 3rd. Nexsyst allows
            one regular run per month and will not create a second.
          </p>
          <ol className="guide-papers">
            {payrollGuide.map((step) => (
              <li key={step.id}>
                <Paper doc={docOf(payrollFlow, step.id)} />
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <figure className="guide-shot guide-shot-wide">
            <img
              src={appShots.payroll.src}
              alt={appShots.payroll.alt}
              width={appShots.payroll.width}
              height={appShots.payroll.height}
              loading="lazy"
            />
            <figcaption>{appShots.payroll.title}. Sample data.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-space bg-[#eef4f1]" aria-labelledby="flow-faq-title">
        <div className="wrap">
          <h2 id="flow-faq-title" className="h-section">
            Questions about the flow
          </h2>
          <dl className="guide-faq">
            {flowFaqs.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand />
    </ContentShell>
  )
}
