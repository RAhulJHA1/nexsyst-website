import { Link } from "react-router-dom"
import { Mail, Phone } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { brand } from "../landing/data"
import { EnquiryForm } from "../landing/EnquiryForm"

export function ContactPage() {
  return (
    <ContentShell crumbs={[{ label: "Contact" }]}>
      <SeoHead
        title="Contact Nexsyst | Request a quotation"
        description={`Contact Nexsyst for a scoped ERP quotation. Email ${brand.email}${brand.phone ? ` or call ${brand.phone}` : ""}.`}
        path="/contact"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Nexsyst",
            url: "https://nexsyst.in/contact",
          },
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Request your Nexsyst quotation"
        lead="Share module mix, users, and timeline — we aim to reply within one business day."
      />
      <div className="section-pad section-space">
        <div className="mx-auto grid max-w-[75rem] gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-4">
            <p className="text-sm leading-relaxed text-[#5c6b7a]">
              <strong className="text-[#0f1c2e]">Direct answer:</strong> The fastest way to reach
              Nexsyst sales is email{" "}
              <a className="font-semibold text-[#0b7a55] hover:underline" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
              {brand.phone ? (
                <>
                  {" "}
                  or phone{" "}
                  <a className="font-semibold text-[#0b7a55] hover:underline" href={brand.phoneHref}>
                    {brand.phone}
                  </a>
                </>
              ) : null}
              .
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="card-soft flex items-center gap-3 p-4 transition hover:border-[rgba(13,159,110,0.35)]"
            >
              <Mail className="h-5 w-5 text-[#0b7a55]" />
              <span>
                <span className="block text-sm font-bold text-[#0f1c2e]">Email</span>
                <span className="text-sm text-[#5c6b7a]">{brand.email}</span>
              </span>
            </a>
            {brand.phone ? (
              <a
                href={brand.phoneHref}
                className="card-soft flex items-center gap-3 p-4 transition hover:border-[rgba(13,159,110,0.35)]"
              >
                <Phone className="h-5 w-5 text-[#0b7a55]" />
                <span>
                  <span className="block text-sm font-bold text-[#0f1c2e]">Phone / WhatsApp</span>
                  <span className="text-sm text-[#5c6b7a]">{brand.phone}</span>
                </span>
              </a>
            ) : null}
            <p className="text-sm text-[#5c6b7a]">
              Browse <Link to="/products" className="font-semibold text-[#0b7a55] hover:underline">products</Link>,{" "}
              <Link to="/faq" className="font-semibold text-[#0b7a55] hover:underline">FAQ</Link>, or{" "}
              <Link to="/resources" className="font-semibold text-[#0b7a55] hover:underline">resources</Link>{" "}
              while you wait.
            </p>
          </aside>

          <div className="card-soft p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </ContentShell>
  )
}
