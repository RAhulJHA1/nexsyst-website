import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { ChevronDown, Menu, X } from "lucide-react"
import { BrandLogo } from "./BrandLogo"
import { brand, siteNavLinks } from "./data"
import { erpModules } from "../data/erp"

const mainLinks = [
  { to: "/business-growth", label: "Business growth" },
  { to: "/document-flow", label: "Document flow" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/services", label: "Services" },
  { to: "/resources", label: "Resources" },
  { to: "/resources/user-guides", label: "User guides" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [modsOpen, setModsOpen] = useState(false)
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
    setModsOpen(false)
  }, [pathname, hash, key])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      setModsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const isCurrent = (to: string) =>
    pathname === to ||
    (pathname.startsWith(`${to}/`) && !mainLinks.some((l) => l.to !== to && l.to === pathname))

  return (
    <header className="nav" data-clear={pathname === "/" && !scrolled && !open}>
      <div className="wrap nav-bar">
        <BrandLogo />
        <nav className="nav-links" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setModsOpen(true)}
            onMouseLeave={() => setModsOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setModsOpen(false)
            }}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1.5"
              aria-expanded={modsOpen}
              onClick={() => setModsOpen(true)}
            >
              Modules
              <ChevronDown className="h-4 w-4" />
            </button>
            {modsOpen ? (
              <div className="nav-drop">
                {erpModules.map((m) => {
                  const Icon = m.icon
                  return (
                    <Link key={m.id} to={`/modules/${m.id}`}>
                      <Icon className="h-5 w-5 shrink-0 text-[#0b7a55]" />
                      <span>
                        {m.name}
                        <small>{m.short}</small>
                      </span>
                    </Link>
                  )
                })}
                <Link to="/products" className="nav-all">
                  See all products with videos
                </Link>
              </div>
            ) : null}
          </div>
          {mainLinks.map((l) => (
            <Link key={l.to} to={l.to} aria-current={isCurrent(l.to) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <Link to="/demo" className="nav-login" aria-current={isCurrent("/demo") ? "page" : undefined}>
            Demo
          </Link>
          <a href={brand.loginUrl} className="nav-login" target="_blank" rel="noreferrer">
            Log in
          </a>
          <Link to="/contact" className="nav-cta">
            Get a quotation
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="wrap nav-sheet" aria-label="Mobile" data-lenis-prevent>
          <Link to="/demo">Live demo</Link>
          <Link to="/business-growth">Business growth</Link>
          <Link to="/document-flow">Document flow</Link>
          <Link to="/#pricing">Pricing</Link>
          {siteNavLinks.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <a href={brand.loginUrl} target="_blank" rel="noreferrer">
            Log in
          </a>
          <Link to="/how-to-sign-in">How to sign in</Link>
        </nav>
      ) : null}
    </header>
  )
}
