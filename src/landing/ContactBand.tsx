import { brand } from "./data"
import { EnquiryForm } from "./EnquiryForm"

/** `moduleName` ticks that module in the form. */
export function ContactBand({ moduleName }: { moduleName?: string }) {
  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title">Get a quotation for your modules</h2>
          <p>Tell us what you need and how many people will use it. We aim to reply within one business day.</p>
          <p className="contact-lines">
            <a href={brand.phoneHref}>{brand.phone}</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
        </div>
        <div className="contact-sheet">
          <EnquiryForm moduleName={moduleName} />
        </div>
      </div>
    </section>
  )
}
