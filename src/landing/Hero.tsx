import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Link } from "react-router-dom"
import { orderFlow } from "./flow"
import { Paper } from "./Paper"

const docs = orderFlow.docs

export function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(4)

  useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % docs.length), 3200)
    return () => window.clearInterval(t)
  }, [reduce])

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
            <a href="#film" className="btn-line">
              <Play className="h-4 w-4 fill-current" />
              Watch the film
            </a>
          </div>
        </div>
        <div className="pile" aria-hidden>
          {docs.map((doc, i) => {
            const rel = (i - active + docs.length) % docs.length
            const pos = rel === docs.length - 1 ? "gone" : rel > 2 ? "wait" : String(rel)
            return (
              <div key={doc.id} className="pile-sheet" data-pos={pos}>
                <Paper doc={doc} hidden />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
