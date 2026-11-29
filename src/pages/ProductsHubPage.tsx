import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { erpModules } from "../data/erp"

export function ProductsHubPage() {
  return (
    <ContentShell crumbs={[{ label: "Products" }]}>
      <SeoHead
        title="Nexsyst Products | CRM, Purchase, Payroll & ERP modules"
        description="Explore Nexsyst ERP modules — CRM, Purchase Orders, Tally Sync, HR, Payroll, Expense, Inventory, Assets, Manufacturing, and more."
        path="/products"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Nexsyst Products",
            description:
              "Modular mid-market ERP apps for CRM, purchase, payroll, and operations.",
            url: "https://nexsyst.in/products",
          },
        ]}
      />
      <PageHero
        eyebrow="Products"
        title="Every Nexsyst module in one place"
        lead="Start with CRM + Purchase or HR + Payroll — then expand. Each module page covers capabilities and buying scope."
      />
      <div className="section-pad section-space">
        <p className="mx-auto mb-10 max-w-3xl text-base leading-relaxed text-[#5c6b7a]">
          <strong className="text-[#0f1c2e]">Direct answer:</strong> Nexsyst products are modular ERP
          apps sharing one login and employee directory. Mid-market teams pick the modules that fix
          Tuesday handoffs first — then grow the suite without changing systems.
        </p>
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {erpModules.map((mod) => {
            const Icon = mod.icon
            return (
              <Link
                key={mod.id}
                to={`/modules/${mod.id}`}
                className="card-soft card-lift group flex flex-col p-5"
              >
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ background: mod.accent }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 flex items-center gap-2 text-lg font-bold text-[#0f1c2e]">
                  {mod.name}
                  <ArrowUpRight className="h-4 w-4 text-[#0d9f6e] opacity-0 transition group-hover:opacity-100" />
                </h2>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0d9f6e]">
                  {mod.short}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5c6b7a]">
                  {mod.description}
                </p>
                <ul className="mt-3 space-y-1 text-xs text-[#5c6b7a]">
                  {mod.features.slice(0, 3).map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <span className="mt-4 text-sm font-semibold text-[#0d9f6e]">Open module →</span>
              </Link>
            )
          })}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center text-sm text-[#5c6b7a]">
          Not sure where to start? Read{" "}
          <Link to="/resources/what-is-nexsyst" className="font-semibold text-[#0d9f6e] hover:underline">
            What is Nexsyst?
          </Link>{" "}
          or <Link to="/contact" className="font-semibold text-[#0d9f6e] hover:underline">request a quotation</Link>.
        </p>
      </div>
    </ContentShell>
  )
}
