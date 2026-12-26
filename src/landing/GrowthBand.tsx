import { Link } from "react-router-dom"
import { appShots } from "../data/appShots"
import { levers } from "../data/growth"
import "./guide.css"
import "./product.css"

export function GrowthBand() {
  const shot = appShots.receivables
  return (
    <section className="section-space money" aria-labelledby="growth-title">
      <div className="wrap">
        <div className="split">
          <div>
            <h2 id="growth-title" className="h-section">
              See where your cash is stuck
            </h2>
            <p className="lead">
              Know who owes you, what is waiting for approval and which jobs are late, before month end.
            </p>
            <p className="mt-6">
              <Link to="/business-growth">See how it helps, and try your own numbers</Link>
            </p>
          </div>
          <figure className="guide-shot">
            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
            <figcaption>Accounts receivable in Nexsyst, with sample data.</figcaption>
          </figure>
        </div>
        <ul className="money-list">
          {levers.slice(0, 3).map((l) => (
            <li key={l.title}>
              <h3>{l.title}</h3>
              <p>{l.help}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
