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

export const whyChoose = [
  {
    title: "One workspace",
    body: "CRM, purchase, HR, and payroll share the same employee and company record.",
  },
  {
    title: "India-ready payroll",
    body: "Attendance-linked payslips with PF, ESI, PT, and TDS structures built in.",
  },
  {
    title: "Faster approvals",
    body: "PO and expense queues move in-product — not buried in WhatsApp threads.",
  },
  {
    title: "Tally bridge",
    body: "Keep ops and accounts aligned without maintaining parallel Excel books.",
  },
  {
    title: "Role-based access",
    body: "Every department sees the modules and actions their role allows.",
  },
  {
    title: "Scoped rollout",
    body: "Start with two modules that hurt most, then expand with confidence.",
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

/** Full-site pages for SEO sitelinks + dwell time */
export const siteNavLinks = [
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/resources", label: "Resources" },
  { to: "/resources/user-guides", label: "User guides" },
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
