import { Link } from "react-router-dom"
import { Mail } from "lucide-react"
import { BrandLogo } from "./BrandLogo"
import { brand } from "./data"
import { erpModules } from "../data/erp"

export function Footer() {
  return (
    <footer className="bg-[#083b2d] text-white/75">
      <div className="px-5 sm:px-12 mx-auto grid max-w-[81rem] gap-8 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <BrandLogo className="text-white" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            CRM, purchase, stores, payroll and Tally in one workspace.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-[#a5dcc3]">Modules</p>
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
          <p className="text-sm font-semibold text-[#a5dcc3]">Company</p>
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
              <Link to="/business-growth" className="hover:text-white">
                Business growth
              </Link>
            </li>
            <li>
              <Link to="/document-flow" className="hover:text-white">
                Document flow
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
              <Link to="/resources/user-guides" className="hover:text-white">
                User guides
              </Link>
            </li>
            <li>
              <Link to="/demo" className="hover:text-white">
                Live demo
              </Link>
            </li>
            <li>
              <Link to="/how-to-sign-in" className="hover:text-white">
                How to sign in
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
          <p className="text-sm font-semibold text-[#a5dcc3]">Get in touch</p>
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
              <Link to="/contact" className="font-semibold text-[#a5dcc3] hover:underline">
                Get a quotation
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="px-5 sm:px-12 mx-auto flex max-w-[81rem] flex-col items-center justify-between gap-3 py-5 text-sm text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. {brand.tagline}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#a5dcc3]"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">{brand.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
