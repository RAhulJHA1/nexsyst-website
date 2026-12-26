import { testimonials } from "./data"

export function Testimonials() {
  const [lead, ...rest] = testimonials
  return (
    <section className="voices" aria-label="What customers say">
      <div className="wrap voices-grid">
        <figure className="voice-lead">
          <blockquote>{lead.quote}</blockquote>
          <figcaption>
            {lead.name}, {lead.role.toLowerCase()}
          </figcaption>
        </figure>
        <div>
          {rest.map((t) => (
            <figure key={t.quote}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                {t.name}, {t.role.toLowerCase()}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
