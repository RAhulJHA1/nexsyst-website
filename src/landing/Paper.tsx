import type { FlowDoc } from "./flow"
import "./paper.css"

/** A sample business document. Highlighted values come from an earlier document. */
export function Paper({ doc, hidden = false }: { doc: FlowDoc; hidden?: boolean }) {
  return (
    <div className="paper" aria-hidden={hidden || undefined}>
      <div className="paper-head">
        <div>
          <p className="paper-name">{doc.name}</p>
          <p className="paper-no">{doc.no}</p>
        </div>
        <span className="paper-date">{doc.date}</span>
      </div>
      <dl>
        {doc.fields.map((f) => (
          <div key={f.label} className="paper-row">
            <dt>{f.label}</dt>
            <dd>
              {f.from ? <mark>{f.value}</mark> : <span>{f.value}</span>}
              {f.from ? <span className="paper-from">from {f.from}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      {doc.total ? (
        <div className="paper-total">
          <span>{doc.total.label}</span>
          <strong>{doc.total.from ? <mark>{doc.total.value}</mark> : doc.total.value}</strong>
        </div>
      ) : null}
      <span className="paper-stamp">{doc.stamp}</span>
    </div>
  )
}
