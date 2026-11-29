import { termsOfService } from "../data/conversion"
import { SeoHead } from "../components/SeoHead"

export function TermsPage() {
  return (
    <article className="py-8">
      <SeoHead
        title="Terms of Service | Nexsyst"
        description="Nexsyst website and quotation terms of service."
        path="/terms"
      />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0d9f6e]">Legal</p>
      <h1 className="mt-3 text-3xl font-extrabold text-[#0f1c2e]">{termsOfService.title}</h1>
      <p className="mt-2 text-sm text-[#5c6b7a]">Last updated {termsOfService.updated}</p>
      {termsOfService.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-xl font-bold text-[#0f1c2e]">{s.heading}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5c6b7a]">{s.body}</p>
        </section>
      ))}
    </article>
  )
}
