export const brand = {
  name: "Nexsyst",
  tagline: "Smart Systems. Better Solutions.",
  email: "info@nexsyst.in",
  phone: "+91 9015689301",
  phoneHref: "tel:+919015689301",
  whatsapp: "919015689301",
  url: "https://nexsyst.in",
  loginUrl: import.meta.env.VITE_APP_LOGIN_URL || "https://app.nexsyst.in",
}

/** Soft pastel icon chips for the “why choose” band */
export const whyChoose = [
  {
    title: "One workspace",
    body: "CRM, purchase, HR, and payroll share the same employee and company record.",
    tint: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "India-ready payroll",
    body: "Attendance-linked payslips with PF, ESI, PT, and TDS structures built in.",
    tint: "bg-sky-50 text-sky-700",
  },
  {
    title: "Faster approvals",
    body: "PO and expense queues move in-product — not buried in WhatsApp threads.",
    tint: "bg-amber-50 text-amber-700",
  },
  {
    title: "Tally bridge",
    body: "Keep ops and accounts aligned without maintaining parallel Excel books.",
    tint: "bg-violet-50 text-violet-700",
  },
  {
    title: "Role-based access",
    body: "Every department sees the modules and actions their role allows.",
    tint: "bg-rose-50 text-rose-700",
  },
  {
    title: "Scoped rollout",
    body: "Start with two modules that hurt most, then expand with confidence.",
    tint: "bg-teal-50 text-teal-700",
  },
]

export const heroMetrics = [
  {
    label: "This month's pipeline",
    value: "₹1.42 Cr",
    hint: "Open opportunities",
    icon: "pipeline" as const,
  },
  {
    label: "PO cycle time",
    value: "2.4 days",
    hint: "Avg approval → issue",
    icon: "cycle" as const,
  },
  {
    label: "Payroll readiness",
    value: "98%",
    hint: "On-time month-end runs",
    icon: "payroll" as const,
  },
]

/** Big dual solution cards — Zudona “two products” pattern */
export const solutionCards = [
  {
    id: "sales-ops",
    eyebrow: "For sales & ops",
    title: "CRM + Purchase",
    blurb: "Pipeline, customers, and purchase demand on one record.",
    points: [
      "Lead → opportunity → customer in one board",
      "PO raise, approve, and receive without WhatsApp",
      "Deal values that feed demand forecasts",
      "Vendor history beside every purchase line",
    ],
    image: "/product/crm-pipeline.jpg",
    href: "/#modules",
    cta: "Explore CRM & Purchase →",
    tint: "from-emerald-50 to-white",
    accent: "#0d9f6e",
  },
  {
    id: "people-pay",
    eyebrow: "For people & finance",
    title: "HR + Payroll",
    blurb: "Attendance to payslip with Indian statutory built in.",
    points: [
      "Muster roll to payable days in one flow",
      "PF / ESI / PT / TDS structures ready",
      "Salary register export for finance",
      "Role-based self-service for employees",
    ],
    image: "/product/payroll-run.jpg",
    href: "/modules/payroll",
    cta: "Explore HR & Payroll →",
    tint: "from-sky-50 to-white",
    accent: "#0284c7",
  },
]

export const testimonials = [
  {
    quote:
      "We stopped rebuilding month-end in Excel. Payroll and attendance finally live in the same place as CRM.",
    name: "Operations lead",
    role: "Mid-market manufacturing",
  },
  {
    quote:
      "Purchase approvals used to sit in WhatsApp. Now the floor sees status without chasing anyone.",
    name: "Procurement manager",
    role: "Industrial services",
  },
  {
    quote:
      "Scoped two modules first, then expanded. The quotation path was clear and implementation stayed phased.",
    name: "IT / systems owner",
    role: "Trading firm",
  },
]

/** Hash links used on the homepage scroll experience */
export const navLinks = [
  { href: "#modules", label: "Modules" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
]

/** Full-site pages for SEO sitelinks + dwell time */
export const siteNavLinks = [
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/resources", label: "Resources" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
]

export const stats = [
  { value: 150, suffix: "+", label: "Companies onboarded" },
  { value: 12, suffix: "+", label: "Live product modules" },
  { value: 98, suffix: "%", label: "Month-end on-time runs" },
  { value: 24, suffix: "/7", label: "Support coverage" },
]

export const featureBlocks = [
  {
    id: "crm",
    eyebrow: "CRM & sales",
    title: "Pipeline clarity without the spreadsheet chase",
    body: "Track leads, opportunities, and follow-ups in one board. When a deal advances, purchase and finance see demand without waiting for a WhatsApp forward.",
    points: ["Kanban & list views", "Activity timelines", "Rupee-ready deal values"],
    image: "/product/crm-pipeline.jpg",
    imageAlt: "CRM pipeline workspace preview",
  },
  {
    id: "purchase",
    eyebrow: "Purchase & vendors",
    title: "Approvals that move as fast as your floor",
    body: "Raise POs, route approvals, and track receiving in a single register. Vendors, amounts, and statuses stay aligned with the teams that need them.",
    points: ["Approval workflows", "Vendor history", "Receiving status"],
    image: "/product/purchase-orders.jpg",
    imageAlt: "Purchase order dashboard preview",
  },
  {
    id: "people",
    eyebrow: "HR & payroll",
    title: "Attendance to payslip — without rebuilding the month",
    body: "Import muster data, edit payable days, and run salary with Indian statutory deductions. Month-end becomes a review, not a rebuild in Excel.",
    points: ["Payable days & LOP", "PF / ESI / TDS ready", "Salary register export"],
    image: "/product/payroll-run.jpg",
    imageAlt: "Payroll run and salary register preview",
  },
  {
    id: "ops",
    eyebrow: "Operations shell",
    title: "One workspace for the whole Tuesday",
    body: "Apps home gives every department the same shell — CRM, purchase, Tally sync, inventory, expense, and manufacturing — without hopping between tools.",
    points: ["Shared employee directory", "Role-based access", "Tally bridge options"],
    image: "/product/apps-home.jpg",
    imageAlt: "Nexsyst apps home module grid",
  },
]

export const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: "₹18,000",
    period: "/ month",
    blurb: "For focused teams piloting CRM + purchase.",
    features: ["Up to 25 users", "CRM & Purchase modules", "Email support", "Standard onboarding"],
    highlighted: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹42,000",
    period: "/ month",
    blurb: "Most mid-market buyers start here.",
    features: [
      "Up to 100 users",
      "CRM, PO, HR & Payroll",
      "Tally sync add-on ready",
      "Priority support & AMC options",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "Plant-wide suites, SSO, and scoped SLAs.",
    features: [
      "Unlimited modules mix",
      "Dedicated success manager",
      "On-prem or private cloud",
      "Custom integrations",
    ],
    highlighted: false,
  },
]

export const faqs = [
  {
    q: "How do we get a Nexsyst quotation?",
    a: "Share module mix, approximate users, and timeline via the quote form. We aim to reply within one business day with a scoped commercial outline.",
  },
  {
    q: "Can we start with only two modules?",
    a: "Yes. Most buyers pilot CRM + Purchase or HR + Payroll first, then expand once the handoff is proven.",
  },
  {
    q: "Does payroll support Indian statutory needs?",
    a: "Payroll is built for India-based processing including structures, attendance-linked pay, and statutory deductions such as PF, ESI, PT, and TDS — configured during implementation.",
  },
  {
    q: "Do you integrate with Tally?",
    a: "Yes. Tally sync can bridge invoices, stock masters, and finance views so ops and accounts stop maintaining parallel books.",
  },
  {
    q: "Is pricing fixed on the website?",
    a: "Commercials depend on module mix and user counts. Growth plan figures are indicative starting bands — your quotation is line-itemed after a short discovery.",
  },
]
