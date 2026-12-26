import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"

/**
 * Thin shell. Marketing pages own Nav/Footer via Home/Module/ContentShell.
 * Legal pages get a minimal frame.
 */
export function SiteLayout() {
  const { pathname, hash, key } = useLocation()
  const isSelfChrome =
    pathname === "/" ||
    pathname.startsWith("/modules/") ||
    pathname.startsWith("/products") ||
    pathname.startsWith("/document-flow") ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/faq") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/resources")

  useEffect(() => {
    if (hash && (pathname === "/" || pathname === "/document-flow")) {
      const id = hash.replace("#", "")
      const t = window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 64
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
        }
      }, 50)
      return () => window.clearTimeout(t)
    }
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash, key])

  if (isSelfChrome) {
    return <Outlet />
  }

  return (
    <div className="min-h-svh bg-white text-[#5c6b7a]">
      <a
        href="/"
        className="section-pad mx-auto flex max-w-[75rem] items-center gap-2 py-5 text-sm font-semibold text-[#0b7a55]"
      >
        ← Back to Nexsyst
      </a>
      <main className="section-pad mx-auto max-w-3xl pb-16">
        <Outlet />
      </main>
    </div>
  )
}
