import { Link } from "react-router-dom"
import { brand } from "./data"

const LOGO = "/nexsyst-logo.png?v=7"
const MARK = "/nexsyst-mark.png?v=7"

/**
 * Official Nexsyst lockup (white artwork on dark).
 * Light nav wraps it in a navy plate so the logo stays visible.
 */
export function BrandLogo({
  className = "",
  heightClass = "h-9 sm:h-10",
  inverted = false,
  compact = false,
}: {
  className?: string
  heightClass?: string
  /** Already on a dark surface (footer) — logo alone, no plate */
  inverted?: boolean
  /** Mark-only (mobile tight layouts) */
  compact?: boolean
}) {
  if (compact) {
    return (
      <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="Nexsyst home">
        <img
          src={MARK}
          alt={brand.name}
          width={44}
          height={44}
          className="h-10 w-10 rounded-xl object-cover shadow-sm sm:h-11 sm:w-11"
          decoding="async"
        />
      </Link>
    )
  }

  if (inverted) {
    return (
      <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="Nexsyst home">
        <img
          src={LOGO}
          alt={`${brand.name} — ${brand.tagline}`}
          width={372}
          height={135}
          className={`${heightClass} w-auto max-w-[min(100%,240px)] object-contain object-left sm:max-w-[280px]`}
          decoding="async"
        />
      </Link>
    )
  }

  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center rounded-xl bg-[#0f1c2e] px-2.5 py-1.5 shadow-[0_10px_24px_-14px_rgba(15,28,46,0.7)] ring-1 ring-black/5 transition hover:ring-[#0d9f6e]/35 ${className}`}
      aria-label="Nexsyst home"
    >
      <img
        src={LOGO}
        alt={`${brand.name} — ${brand.tagline}`}
        width={372}
        height={135}
        className={`${heightClass} w-auto max-w-[min(100%,200px)] object-contain object-left sm:max-w-[240px]`}
        decoding="async"
      />
    </Link>
  )
}
