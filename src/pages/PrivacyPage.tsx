import { privacyPolicy } from "../data/conversion"
import { SeoHead } from "../components/SeoHead"

export function PrivacyPage() {
  return (
    <article className="py-8">
      <SeoHead
        title="Privacy Policy | Nexsyst"
        description="Nexsyst privacy policy — how we handle enquiry data, quotations, and site analytics."
        path="/privacy"
      />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0d9f6e]">Legal</p>
      <h1 className="mt-3 text-3xl font-extrabold text-[#0f1c2e]">{privacyPolicy.title}</h1>
      <p className="mt-2 text-sm text-[#5c6b7a]">Last updated {privacyPolicy.updated}</p>
      {privacyPolicy.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-xl font-bold text-[#0f1c2e]">{s.heading}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5c6b7a]">{s.body}</p>
        </section>
      ))}
    </article>
  )
}
