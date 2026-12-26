import { useEffect, useRef, type ReactNode } from "react"

/** Rendered from film/index.html. See README, "Re-render the film". */
export const FILM = {
  mp4: "/video/nexsyst-document-flow.mp4",
  poster: "/video/nexsyst-document-flow.jpg",
}

export function Film({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Start once when the film scrolls into view; pause when it leaves. A viewer's own pause is respected.
    let autoPaused = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && autoPaused) {
          autoPaused = false
          video.play().catch(() => {})
        } else if (!entry.isIntersecting && !video.paused) {
          autoPaused = true
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <section id="film" className="film" aria-labelledby="film-title">
      <div className="wrap">
        <h2 id="film-title">Eight documents in under a minute</h2>
        <video
          ref={ref}
          controls
          muted
          playsInline
          preload="none"
          poster={FILM.poster}
          width={1920}
          height={1080}
          aria-label="Silent film: one sample order moves from enquiry to invoice through Nexsyst. The same steps are described in the next section."
        >
          <source src={FILM.mp4} type="video/mp4" />
        </video>
        {children}
      </div>
    </section>
  )
}
