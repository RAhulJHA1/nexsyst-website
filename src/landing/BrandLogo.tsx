import { useId } from "react"
import { Link } from "react-router-dom"
import { brand } from "./data"

/** Nexsyst mark, redrawn as a vector from the official lockup. Takes the text colour. */
export function Mark({ className = "" }: { className?: string }) {
  const fold = useId()
  return (
    <svg viewBox="29 26 88 89" className={className} aria-hidden fill="currentColor">
      <defs>
        <linearGradient id={fold} gradientUnits="userSpaceOnUse" x1="42" y1="62" x2="31" y2="78">
          <stop stopColor="currentColor" stopOpacity=".25" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <path fill={`url(#${fold})`} d="M30 52 52 75v21L35.5 112Q30 115 30 109Z" />
      <path d="M32 51l6-5.5Q39.5 44 42 44h11.500q3 0 5 2.200L87 78V64h11V53.500h10.500V103L102 109.500H86.500q-2.500 0-4.300-2ZM99 30h9.500v10H99ZM86.500 42h11v11h-11ZM110 43h5v5h-5Z" />
    </svg>
  )
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`brand-logo ${className}`} aria-label={`${brand.name} home`}>
      <Mark className="brand-mark" />
      <span className="brand-word" aria-hidden />
    </Link>
  )
}
