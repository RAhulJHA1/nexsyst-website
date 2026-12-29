import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { ArrowRight, Check, Play } from "lucide-react"
import { Link } from "react-router-dom"
import { orderFlow } from "./flow"

const docs = orderFlow.docs

/** One order: its documents down the side, the current one open beside them. */
function OrderPanel({ active }: { active: number }) {
  return (
    <div className="order">
      <ol className="order-rail">
        {docs.map((doc, i) => (
          <li key={doc.id} data-state={i < active ? "done" : i === active ? "now" : "next"}>
            <i>{i < active ? <Check strokeWidth={3.5} /> : null}</i>
            <span>{doc.name}</span>
          </li>
        ))}
      </ol>
      {/* Every document is laid out in the same cell, so the panel never changes height. */}
      <div className="order-docs">
        {docs.map((doc, i) => (
          <div key={doc.id} className="order-doc" data-on={i === active}>
            <div className="order-head">
              <div>
                <p className="order-name">{doc.name}</p>
                <p className="order-no">
                  {doc.no}, <span>{doc.date}</span>
                </p>
              </div>
              <span className="order-status">{doc.stamp}</span>
            </div>
            <dl>
              {[...doc.fields, ...(doc.total ? [doc.total] : [])].map((f) => (
                <div key={f.label} data-total={f === doc.total || undefined}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.from ? <small>from {f.from}</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(4)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % docs.length), 3200)
    return () => window.clearInterval(t)
  }, [reduce, paused])

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Follow one order from enquiry to invoice</h1>
          <p>
            Nexsyst puts CRM, purchase, stores, payroll and Tally in one workspace. Each document picks up
            where the last one stopped, so nobody has to chase it on WhatsApp or retype it in Excel.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-paper">
              Get a quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/demo" className="btn-line">
              Try the live demo
            </Link>
            <a href="#film" className="btn-line">
              <Play className="h-4 w-4 fill-current" />
              Watch the film
            </a>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-hidden
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <OrderPanel active={active} />
        </div>
      </div>
    </section>
  )
}
