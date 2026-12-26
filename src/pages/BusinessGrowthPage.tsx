import { Link } from "react-router-dom"
import { ContentShell } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, faqJsonLd, orgJsonLd } from "../components/SeoHead"
import { appShots } from "../data/appShots"
import { growthFaqs, levers, weeklyQuestions } from "../data/growth"
import { ContactBand } from "../landing/ContactBand"
import { SavingsCalculator } from "../landing/SavingsCalculator"
import "../landing/guide.css"
import "../landing/product.css"

export function BusinessGrowthPage() {
  return (
    <ContentShell>
      <SeoHead
        title="How ERP improves cash flow and profit | Nexsyst"
        description="See how Nexsyst helps you collect sooner, control purchases, protect margins and save staff time. Estimate the effect with your own numbers."
        path="/business-growth"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Business growth", path: "/business-growth" },
          ]),
          faqJsonLd(growthFaqs),
        ]}
      />
      <header className="product-hero">
        <div className="wrap product-hero-grid">
          <div>
            <h1>Keep more of the money your business already earns</h1>
            <p>
              Growth needs cash. Late payments, unplanned purchases and repeated work quietly use it up. Nexsyst shows you
              where that happens, so you can act the same week.
            </p>
            <div className="product-actions">
              <a href="#calculator" className="btn-brand">
                Try your own numbers
              </a>
              <a href="#levers" className="btn-ghost-ink">
                See the six areas
              </a>
            </div>
          </div>
          <figure className="guide-shot">
            <img
              src={appShots.business.src}
              alt={appShots.business.alt}
              width={appShots.business.width}
              height={appShots.business.height}
            />
            <figcaption>The business dashboard in Nexsyst, with sample data.</figcaption>
          </figure>
        </div>
      </header>

      <section id="levers" className="section-space scroll-mt-16 money" aria-labelledby="levers-title">
        <div className="wrap">
          <h2 id="levers-title" className="h-section">
            Six places where money slips away
          </h2>
          <ul className="money-list">
            {levers.map((l) => (
              <li key={l.title}>
                <h3>{l.title}</h3>
                <p>{l.leak}</p>
                <p>{l.help}</p>
                <p>
                  <Link to={`/modules/${l.moduleId}`}>{l.link}</Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="calculator" className="section-space scroll-mt-16 bg-[#eef4f1]" aria-labelledby="calc-title">
        <div className="wrap">
          <h2 id="calc-title" className="h-section">
            Try it with your own numbers
          </h2>
          <p className="lead mb-10">Change any value. Nothing you type here is sent to us.</p>
          <SavingsCalculator />
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="collect-title">
        <div className="wrap split">
          <div>
            <h2 id="collect-title" className="h-section">
              Start with the money you are owed
            </h2>
            <p className="lead">
              Receivables from Tally are sorted by how late they are. Open a customer to see each bill, note the date they
              promised and send a reminder by WhatsApp or email.
            </p>
            <p className="lead">The next follow-up date stays on the list, so nobody has to remember it.</p>
            <p className="mt-6">
              <Link to="/modules/tally" className="font-semibold text-[#0b7a55] underline underline-offset-4">
                Watch the Tally Sync video
              </Link>
            </p>
          </div>
          <figure className="guide-shot">
            <img
              src={appShots.receivables.src}
              alt={appShots.receivables.alt}
              width={appShots.receivables.width}
              height={appShots.receivables.height}
              loading="lazy"
            />
            <figcaption>Accounts receivable, with sample data.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-space bg-[#eef4f1]" aria-labelledby="weekly-title">
        <div className="wrap">
          <h2 id="weekly-title" className="h-section">
            Questions you can answer every Monday
          </h2>
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Where to look</th>
              </tr>
            </thead>
            <tbody>
              {weeklyQuestions.map((q) => (
                <tr key={q.ask}>
                  <td data-label="Question">{q.ask}</td>
                  <td data-label="Where to look">
                    {q.where} in <Link to={`/modules/${q.moduleId}`}>{q.module}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="growth-faq-title">
        <div className="wrap">
          <h2 id="growth-faq-title" className="h-section">
            Fair questions about the return
          </h2>
          <dl className="guide-faq">
            {growthFaqs.map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand />
    </ContentShell>
  )
}
