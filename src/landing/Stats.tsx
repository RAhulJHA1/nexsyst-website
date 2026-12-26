import { stats, whyChoose } from "./data"

export function Stats() {
  return (
    <section id="stats" className="section-space mesh-soft">
      <div className="wrap why">
        <h2 className="h-section">Built for companies that have outgrown Excel</h2>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                {s.value}
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="reasons">
          {whyChoose.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
