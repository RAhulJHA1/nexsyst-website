import { clientLogos } from "../data/clients"
import { Reveal } from "./Motion"

export function TrustStrip() {
  const loop = [...clientLogos, ...clientLogos]

  return (
    <section className="relative z-10 -mt-4 border-b border-[rgba(15,28,46,0.06)] bg-white pb-12 pt-14">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#0d9f6e]">
            Trusted across industries
          </p>
        </Reveal>
        <div className="relative mt-7 overflow-hidden rounded-2xl border border-[rgba(15,28,46,0.06)] bg-[#f8fafb] py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafb] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafb] to-transparent" />
          <div className="marquee-track gap-10 px-4">
            {loop.map((c, i) => (
              <div
                key={`${c.id}-${i}`}
                className="flex h-12 min-w-[10rem] items-center justify-center gap-2.5 rounded-xl bg-white px-5 shadow-sm"
              >
                {c.src ? (
                  <img src={c.src} alt="" className="h-7 w-7 object-contain opacity-75" />
                ) : null}
                <span className="text-sm font-semibold text-[#0f1c2e]/75">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
