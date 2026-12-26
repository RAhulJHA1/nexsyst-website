import { Link } from "react-router-dom"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { erpModules } from "../data/erp"
import { moduleContent } from "../data/moduleContent"
import { ContactBand } from "../landing/ContactBand"
import { moduleFilmSrc } from "../landing/ModuleFilm"
import "../landing/product.css"

const groups = [
  { title: "Win and price the work", lead: "Follow every enquiry and quote from current prices.", ids: ["crm", "aicosting"] },
  { title: "Buy, build and deliver", lead: "Check stock, approve purchases and ship on the date you promised.", ids: ["po", "mfg", "inventory"] },
  { title: "Collect and control cash", lead: "See what is due, what is owed and what the team is spending.", ids: ["tally", "expense"] },
  { title: "Manage and pay your people", lead: "Carry one attendance record through to the payslip.", ids: ["hr", "employee", "payroll"] },
  { title: "Look after the workplace", lead: "Know where your assets are and who is on site.", ids: ["eam", "gatepass"] },
]

export function ProductsHubPage() {
  return (
    <ContentShell crumbs={[{ label: "Products" }]}>
      <SeoHead
        title="Nexsyst products: 12 connected ERP modules with videos"
        description="CRM, AI Costing, Purchase, Manufacturing, Inventory, Tally Sync, Expense, HR, People, Payroll, Assets and Gate Pass. See what each one does and how it helps your finances."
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
            description: "Twelve connected ERP modules for mid-market companies in India.",
            url: "https://nexsyst.in/products",
          },
        ]}
      />
      <PageHero
        eyebrow="Products"
        title="Twelve modules, one record of your business"
        lead="Pick the job you want to fix first. Each page has a short video from the app, how the work flows and what it does for your money."
      />
      <div className="wrap pb-20">
        {groups.map((g) => (
          <section key={g.title} className="hub-group">
            <h2 className="h-section">{g.title}</h2>
            <p>{g.lead}</p>
            <ul className="hub-cards">
              {g.ids.map((id) => {
                const mod = erpModules.find((m) => m.id === id)
                if (!mod) return null
                return (
                  <li key={id}>
                    <Link to={`/modules/${id}`}>
                      <img src={moduleFilmSrc(id).poster} alt="" width={1280} height={720} loading="lazy" />
                      <h3>{mod.name}</h3>
                      <p>{moduleContent[id].lead}</p>
                      <span>Watch and explore {mod.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
      <ContactBand />
    </ContentShell>
  )
}
