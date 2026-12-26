import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  ArrowLeftRight, BadgeCheck, BookOpen, Boxes, Calculator, CalendarDays, ChartColumn, ClipboardCheck, Download, Eye, Factory,
  FileSignature, FileText, HandCoins, HardDrive, IndianRupee, Layers, LayoutGrid, Monitor, PackageCheck, Receipt, Scale, ScanLine,
  Search, ShieldCheck, ShoppingCart, TrendingUp, UserCog, Users, Wallet, type LucideIcon,
} from "lucide-react"
import { ContentShell } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { guidesUpdated, userGuides, type UserGuide } from "../data/userGuides"
import { ContactBand } from "../landing/ContactBand"
import "../landing/userGuides.css"

const icons: Record<string, LucideIcon> = {
  ArrowLeftRight, BadgeCheck, Boxes, Calculator, CalendarDays, ChartColumn, ClipboardCheck, Factory, FileSignature, HandCoins,
  HardDrive, IndianRupee, Layers, LayoutGrid, Monitor, PackageCheck, Receipt, Scale, ScanLine, ShieldCheck, ShoppingCart,
  TrendingUp, UserCog, Users, Wallet,
}

const colors: Record<string, string> = {
  "Getting started": "#0b4a38",
  Sales: "#b3261e",
  "Purchase & stores": "#a34700",
  Production: "#6d4c41",
  "People & payroll": "#1f5fae",
  Finance: "#0b7a55",
  "Assets & visitors": "#5e35b1",
}

const slugOf = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-")
const categories = [...new Set(userGuides.map((g) => g.category))].map((name) => ({
  name,
  slug: slugOf(name),
  count: userGuides.filter((g) => g.category === name).length,
}))
const totalPages = userGuides.reduce((sum, g) => sum + g.pages, 0)
const updated = new Date(`${guidesUpdated}T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
const size = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`

const textOf = (g: UserGuide) => `${g.title} ${g.description} ${g.category} ${g.keywords}`.toLowerCase()
const matches = (g: UserGuide, words: string[]) => {
  const text = textOf(g)
  return words.every((w) => text.includes(w))
}

const jsonLd = [
  orgJsonLd(),
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "User guides", path: "/resources/user-guides" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Nexsyst user guides",
    url: "https://nexsyst.in/resources/user-guides",
    hasPart: userGuides.map((g) => ({
      "@type": "DigitalDocument",
      name: g.title,
      description: g.description,
      encodingFormat: "application/pdf",
      url: `https://nexsyst.in${g.file}`,
    })),
  },
]

function GuideCard({ guide }: { guide: UserGuide }) {
  const Icon = icons[guide.icon] ?? BookOpen
  return (
    <li className="ug-card" style={{ "--c": colors[guide.category] } as React.CSSProperties}>
      <div className="ug-card-top">
        <span className="ug-icon">
          <Icon aria-hidden />
        </span>
        <span className="ug-no">Guide {guide.number}</span>
      </div>
      <h3>{guide.title}</h3>
      <p>{guide.description}</p>
      <p className="ug-meta">
        <FileText aria-hidden /> PDF, {guide.pages} pages, {size(guide.bytes)}
      </p>
      <div className="ug-actions">
        <a href={guide.file} target="_blank" rel="noreferrer" aria-label={`Preview ${guide.title} (opens in a new tab)`}>
          <Eye aria-hidden /> Preview
        </a>
        <a href={guide.file} download aria-label={`Download ${guide.title}`}>
          <Download aria-hidden /> Download
        </a>
      </div>
    </li>
  )
}

export function UserGuidesPage() {
  const { search, key } = useLocation()
  const [query, setQuery] = useState(() => new URLSearchParams(search).get("q") ?? "")
  const [teamSlug, setTeamSlug] = useState(() => new URLSearchParams(search).get("team") ?? "")
  const team = categories.find((c) => c.slug === teamSlug)

  // A real navigation, such as the User guides link in the menu, sets the filters again.
  useEffect(() => {
    const params = new URLSearchParams(search)
    setQuery(params.get("q") ?? "")
    setTeamSlug(params.get("team") ?? "")
  }, [search, key])

  // Keep the address shareable without a router navigation: SiteLayout scrolls to the top on each one.
  const filter = (nextQuery: string, nextTeam: string) => {
    setQuery(nextQuery)
    setTeamSlug(nextTeam)
    const params = new URLSearchParams()
    if (nextQuery) params.set("q", nextQuery)
    if (nextTeam) params.set("team", nextTeam)
    const qs = params.toString()
    window.history.replaceState(window.history.state, "", qs ? `?${qs}` : window.location.pathname)
  }

  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return userGuides.filter((g) => matches(g, words))
  }, [query])
  const shown = team ? found.filter((g) => g.category === team.name) : found

  return (
    <ContentShell>
      <SeoHead
        title="Nexsyst user guides: free PDF help for every app"
        description={`${userGuides.length} step-by-step Nexsyst guides with screenshots: CRM, purchase orders, production, leave, payroll, expenses, Tally, assets and gate pass. Read online or download.`}
        path="/resources/user-guides"
        jsonLd={jsonLd}
      />

      <header className="ug-hero">
        <div className="wrap ug-hero-grid">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="ug-crumbs">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/resources">Resources</Link></li>
                <li aria-current="page">User guides</li>
              </ol>
            </nav>
            <h1>Learn Nexsyst, one task at a time</h1>
            <p>
              Each guide shows the screen, explains who uses it and lists the steps. Read it in your browser, or download the
              PDF and send it to your team.
            </p>
          </div>
          <div className="ug-facts">
            <dl>
              <div><dt>User guides</dt><dd>{userGuides.length}</dd></div>
              <div><dt>Pages of help</dt><dd>{totalPages}</dd></div>
              <div><dt>Teams covered</dt><dd>{categories.length - 1}</dd></div>
              <div><dt>Last updated</dt><dd>{updated}</dd></div>
            </dl>
            <p>Free to read and download. No sign-up needed.</p>
          </div>
        </div>
      </header>

      <section className="ug-body" aria-labelledby="ug-title">
        <div className="wrap">
          <h2 id="ug-title" className="sr-only">Find a guide</h2>
          <label className="ug-search">
            <Search aria-hidden />
            <span className="sr-only">Search the guides</span>
            <input
              type="search"
              value={query}
              onChange={(e) => filter(e.target.value, teamSlug)}
              placeholder="Search, for example payslip, approve or vendor"
            />
          </label>
          <div className="ug-chips" role="group" aria-label="Filter by team">
            <button type="button" aria-pressed={!team} onClick={() => filter(query, "")}>
              All guides <span>{userGuides.length}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={team === c}
                onClick={() => filter(query, c.slug)}
                style={{ "--c": colors[c.name] } as React.CSSProperties}
              >
                {c.name} <span>{c.count}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {shown.length} {shown.length === 1 ? "guide" : "guides"} shown
          </p>
          {shown.length ? (
            <ul className="ug-grid">
              {shown.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </ul>
          ) : (
            <div className="ug-empty">
              <p>
                <strong>No guide matches “{query}”{team ? ` in ${team.name}` : ""}.</strong>
              </p>
              <p>Try a shorter word, or ask us and we will help you.</p>
              <div>
                <button type="button" onClick={() => filter("", "")}>
                  Show all guides
                </button>
                <Link to="/contact">Contact us</Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <ContactBand />
    </ContentShell>
  )
}
