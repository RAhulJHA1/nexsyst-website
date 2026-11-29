import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { Loader2, Mail, Phone, Send } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { brand } from "../landing/data"

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle")
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    setStatus("loading")
    const subject = encodeURIComponent(`Nexsyst enquiry — ${form.company || form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\n\n${form.message}`,
    )
    window.setTimeout(() => {
      window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
      setStatus("ok")
    }, 400)
  }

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
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-4">
            <p className="text-sm leading-relaxed text-[#5c6b7a]">
              <strong className="text-[#0f1c2e]">Direct answer:</strong> The fastest way to reach
              Nexsyst sales is email{" "}
              <a className="font-semibold text-[#0d9f6e] hover:underline" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
              {brand.phone ? (
                <>
                  {" "}
                  or phone{" "}
                  <a className="font-semibold text-[#0d9f6e] hover:underline" href={brand.phoneHref}>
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
              <Mail className="h-5 w-5 text-[#0d9f6e]" />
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
                <Phone className="h-5 w-5 text-[#0d9f6e]" />
                <span>
                  <span className="block text-sm font-bold text-[#0f1c2e]">Phone / WhatsApp</span>
                  <span className="text-sm text-[#5c6b7a]">{brand.phone}</span>
                </span>
              </a>
            ) : null}
            <p className="text-sm text-[#5c6b7a]">
              Browse <Link to="/products" className="font-semibold text-[#0d9f6e] hover:underline">products</Link>,{" "}
              <Link to="/faq" className="font-semibold text-[#0d9f6e] hover:underline">FAQ</Link>, or{" "}
              <Link to="/resources" className="font-semibold text-[#0d9f6e] hover:underline">resources</Link>{" "}
              while you wait.
            </p>
          </aside>

          <div className="card-soft p-6 sm:p-8">
            {status === "ok" ? (
              <p className="text-sm font-semibold text-[#0d9f6e]">
                Opening your email client — if it does not open, write to {brand.email} directly.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["name", "Your name", "text", true],
                    ["email", "Work email", "email", true],
                    ["phone", "Phone", "tel", false],
                    ["company", "Company", "text", false],
                  ] as const
                ).map(([key, label, type, required]) => (
                  <label key={key} className="block text-sm sm:col-span-1">
                    <span className="font-semibold text-[#0f1c2e]">{label}</span>
                    <input
                      required={required}
                      type={type}
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[rgba(15,28,46,0.12)] bg-white px-3 py-2.5 text-sm text-[#0f1c2e] outline-none focus:border-[#0d9f6e]"
                    />
                  </label>
                ))}
                <label className="block text-sm sm:col-span-2">
                  <span className="font-semibold text-[#0f1c2e]">
                    Modules, users & message
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="e.g. CRM + Purchase, ~40 users, go-live in Q1…"
                    className="mt-1.5 w-full rounded-xl border border-[rgba(15,28,46,0.12)] bg-white px-3 py-2.5 text-sm text-[#0f1c2e] outline-none focus:border-[#0d9f6e]"
                  />
                </label>
                <button type="submit" className="btn-brand sm:col-span-2" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </ContentShell>
  )
}
