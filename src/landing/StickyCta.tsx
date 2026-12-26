import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

/** Phone-only quotation bar, once the page's own button has scrolled away. */
export function StickyCta() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!show || pathname === "/contact") return null
  return (
    <div className="sticky-cta">
      <Link to="/contact" className="btn-brand">
        Get a quotation
      </Link>
    </div>
  )
}
