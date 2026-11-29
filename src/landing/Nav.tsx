import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ChevronDown, Headphones, LogIn, Mail, Menu, Phone, X } from "lucide-react"
import { BrandLogo } from "./BrandLogo"
import { brand, navLinks, siteNavLinks } from "./data"
import { erpModules } from "../data/erp"

function scrollToHash(href: string) {
  const id = href.replace("#", "")
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 96
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [modsOpen, setModsOpen] = useState(false)
  const reduce = useReducedMotion()
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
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
  }, [location.pathname, location.hash])

  const goHash = (href: string) => {
    setOpen(false)
    if (!onHome) {
      navigate(`/${href}`)
      return
    }
    scrollToHash(href)
  }

  return (
    <motion.header
      initial={reduce ? false : { y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-50"
      onMouseLeave={() => setModsOpen(false)}
    >
      {/* Utility bar — Zudona-style dark strip */}
      <div className="hidden border-b border-white/10 bg-[#0f1c2e] text-[12px] text-white/80 sm:block">
        <div className="section-pad mx-auto flex h-9 max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              {brand.email}
            </a>
            {brand.phone ? (
              <a
                href={brand.phoneHref || `tel:${brand.phone}`}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                {brand.phone}
              </a>
            ) : null}
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${brand.email}?subject=Talk%20to%20sales`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Headphones className="h-3.5 w-3.5" />
              Talk to sales
            </a>
            <a
              href={brand.loginUrl}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-semibold text-white transition hover:bg-white/20"
              target="_blank"
              rel="noreferrer"
            >
              <LogIn className="h-3.5 w-3.5" />
              Customer log in
            </a>
          </div>
        </div>
      </div>

      {/* Main white nav */}
      <div
        className={`border-b transition ${
          scrolled
            ? "border-[rgba(15,28,46,0.08)] bg-white/95 shadow-[0_12px_40px_-28px_rgba(15,28,46,0.45)] backdrop-blur-md"
            : "border-transparent bg-white"
        }`}
      >
        <div className="section-pad mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 xl:gap-4">
          <BrandLogo className="xl:hidden" compact />
          <BrandLogo className="hidden xl:inline-flex" />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            <div className="relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-[#5c6b7a] transition hover:text-[#0f1c2e]"
                onMouseEnter={() => setModsOpen(true)}
                onFocus={() => setModsOpen(true)}
                onClick={() => (onHome ? goHash("#modules") : navigate("/products"))}
                aria-expanded={modsOpen}
              >
                Modules
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </button>
              <AnimatePresence>
                {modsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-0 top-full z-50 mt-2 w-[22rem] rounded-xl border border-[rgba(15,28,46,0.08)] bg-white p-2 shadow-xl"
                  >
                    <div className="grid max-h-[22rem] grid-cols-1 gap-0.5 overflow-y-auto">
                      {erpModules.map((m) => {
                        const Icon = m.icon
                        return (
                          <Link
                            key={m.id}
                            to={`/modules/${m.id}`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-[#f4f7f9]"
                            onClick={() => setModsOpen(false)}
                          >
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                              style={{ background: m.accent }}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-[#0f1c2e]">
                                {m.name}
                              </span>
                              <span className="block text-xs text-[#5c6b7a]">{m.short}</span>
                            </span>
                          </Link>
                        )
                      })}
                    </div>
                    <Link
                      to="/products"
                      className="mt-1 block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0d9f6e] hover:bg-[#f4f7f9]"
                      onClick={() => setModsOpen(false)}
                    >
                      View all products →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {onHome
              ? navLinks
                  .filter((l) => l.href !== "#modules")
                  .map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        goHash(link.href)
                      }}
                      className="relative rounded-md px-3 py-2 text-sm font-semibold text-[#5c6b7a] transition hover:text-[#0f1c2e] after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#0d9f6e] after:transition hover:after:scale-x-100"
                    >
                      {link.label}
                    </a>
                  ))
              : null}

            {siteNavLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative rounded-md px-3 py-2 text-sm font-semibold transition after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-[#0d9f6e] after:transition ${
                  location.pathname === link.to || location.pathname.startsWith(`${link.to}/`)
                    ? "text-[#0f1c2e] after:scale-x-100"
                    : "text-[#5c6b7a] after:scale-x-0 hover:text-[#0f1c2e] hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={onHome ? "#pricing" : "/#pricing"}
              className="btn-brand hidden md:inline-flex xl:text-base"
              onClick={(e) => {
                e.preventDefault()
                goHash("#pricing")
              }}
            >
              Get quotation →
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(15,28,46,0.12)] text-[#0f1c2e] xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[rgba(15,28,46,0.08)] bg-white xl:hidden"
              aria-label="Mobile"
            >
              <div className="section-pad flex max-h-[80vh] flex-col overflow-y-auto py-3">
                {siteNavLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="rounded-lg px-3 py-3 text-base font-semibold text-[#0f1c2e]"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                {onHome
                  ? navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="rounded-lg px-3 py-3 text-base font-semibold text-[#0f1c2e]"
                        onClick={(e) => {
                          e.preventDefault()
                          goHash(link.href)
                        }}
                      >
                        {link.label}
                      </a>
                    ))
                  : null}
                <p className="mt-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0d9f6e]">
                  Modules
                </p>
                {erpModules.map((m) => (
                  <Link
                    key={m.id}
                    to={`/modules/${m.id}`}
                    className="rounded-lg px-3 py-2.5 text-sm text-[#5c6b7a]"
                    onClick={() => setOpen(false)}
                  >
                    {m.name}
                  </Link>
                ))}
                <a
                  href={brand.loginUrl}
                  className="mt-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0f1c2e]"
                  target="_blank"
                  rel="noreferrer"
                >
                  Customer log in
                </a>
                <Link to="/contact" className="btn-brand mt-3" onClick={() => setOpen(false)}>
                  Get quotation →
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
