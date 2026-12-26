const steps = [
  { title: "Tell us your modules", body: "Share the modules, the number of users and when you want to go live." },
  { title: "Get an itemised quotation", body: "We aim to reply within one business day, with every line priced." },
  { title: "Pilot, then expand", body: "Start with the two modules that hurt most. Add more once they work." },
]

export function HowItWorks() {
  return (
    <section className="section-space bg-white">
      <div className="wrap">
        <h2 className="h-section">From first call to go-live</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
