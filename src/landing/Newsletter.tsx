import { useState, type FormEvent } from "react"
import { ArrowRight, Loader2, Send } from "lucide-react"
import { brand } from "./data"
import { Reveal } from "./Motion"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle")

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || status === "loading") return
    setStatus("loading")
    window.setTimeout(() => {
      setStatus("ok")
      setEmail("")
    }, 700)
  }

  return (
    <section id="contact" className="section-space bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] text-white shadow-[0_36px_80px_-40px_rgba(13,159,110,0.55)]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b865c] via-[#0d9f6e] to-[#0f1c2e]" />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15), transparent 35%)",
              }}
              aria-hidden
            />
            <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="border-b border-white/15 p-8 sm:p-11 lg:border-b-0 lg:border-r lg:border-white/15">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  Ready to run smarter?
                </p>
                <h2 className="mt-3 text-[clamp(1.65rem,3.2vw,2.35rem)] font-extrabold text-white text-balance">
                  Request your free Nexsyst quotation
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                  Join mid-market teams consolidating CRM, purchase, and payroll. We reply within one
                  business day with a scoped commercial outline.
                </p>
                <a
                  href={`mailto:${brand.email}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0b865c] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Email {brand.email}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-11">
                {status === "ok" ? (
                  <p className="text-sm font-semibold text-white">
                    Thanks — you’re on the list. We’ll be in touch with useful updates only.
                  </p>
                ) : (
                  <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                    <label className="sr-only" htmlFor="newsletter-email">
                      Work email
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email"
                      className="w-full flex-1 rounded-xl border border-white/25 bg-white/10 px-4 py-3.5 text-sm text-white outline-none backdrop-blur-sm placeholder:text-white/55 focus:border-white/60"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0f1c2e] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#162636]"
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      Subscribe
                    </button>
                  </form>
                )}
                <p className="mt-3 text-xs text-white/65">
                  Prefer a scoped quote?{" "}
                  <a href={`mailto:${brand.email}`} className="font-semibold text-white hover:underline">
                    {brand.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
