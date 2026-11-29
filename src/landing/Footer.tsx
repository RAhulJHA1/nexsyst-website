import { Link } from "react-router-dom"
import { Mail, Share2 } from "lucide-react"
import { BrandLogo } from "./BrandLogo"
import { brand } from "./data"
import { erpModules } from "../data/erp"

export function Footer() {
  return (
    <footer className="border-t border-[rgba(15,28,46,0.08)] bg-[#0f1c2e] text-white/75">
      <div className="section-pad mx-auto grid max-w-6xl gap-8 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <BrandLogo inverted heightClass="h-11 sm:h-12" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            The all-in-one platform to run CRM, purchase, payroll, and operations — built for
            mid-market teams that need one system of record.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3dcea0]">Modules</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {erpModules.slice(0, 6).map((m) => (
              <li key={m.id}>
                <Link to={`/modules/${m.id}`} className="hover:text-white">
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3dcea0]">Company</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link to="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white">
                Products
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link to="/resources" className="hover:text-white">
                Resources
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
            <li>
              <a href={brand.loginUrl} className="hover:text-white" target="_blank" rel="noreferrer">
                Log in
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3dcea0]">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${brand.email}`} className="hover:text-white">
                {brand.email}
              </a>
            </li>
            {brand.phone ? (
              <li>
                <a href={brand.phoneHref || `tel:${brand.phone}`} className="hover:text-white">
                  {brand.phone}
                </a>
              </li>
            ) : null}
            <li>
              <Link to="/contact" className="font-semibold text-[#3dcea0] hover:underline">
                Request quotation →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-pad mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 py-5 text-sm text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. {brand.tagline}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#3dcea0]"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">{brand.email}</span>
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#3dcea0]"
              aria-label="LinkedIn"
            >
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
