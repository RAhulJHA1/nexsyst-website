import { faqs as landingFaqs } from "../landing/data"

/** Standalone FAQ page — expanded for AEO sitelinks */
export const siteFaqs = [
  ...landingFaqs,
  {
    q: "What is Nexsyst?",
    a: "Nexsyst is a mid-market ERP workspace for CRM, purchase orders, HR, India payroll, expense, inventory, and Tally sync — so departments share one system of record instead of WhatsApp and Excel handoffs.",
  },
  {
    q: "Where is Nexsyst based / who do you serve?",
    a: "Nexsyst serves mid-market manufacturers, trading firms, and industrial service companies in India. Contact info@nexsyst.in or +91 9015689301 for a scoped quotation.",
  },
  {
    q: "How is Nexsyst different from Zoho or Tally alone?",
    a: "Tally remains strong for accounting; Zoho covers many cloud apps. Nexsyst focuses on connected mid-market ops — CRM-to-PO discipline, attendance-linked payroll, and optional Tally bridging in one shell your teams already recognise.",
  },
  {
    q: "Do you offer onboarding and training?",
    a: "Yes. Implementation is phased: discovery, configuration, pilot training, and go-live support. Enterprise plans can include dedicated success management.",
  },
  {
    q: "Is there a free trial?",
    a: "Commercial paths are quotation-led for module mix and users. Request a discovery call — we scope a pilot that proves value without a multi-year freeze.",
  },
]

export const aboutContent = {
  title: "About Nexsyst",
  lead: "Smart Systems. Better Solutions. — one ERP workspace for mid-market teams that need CRM, purchase, payroll, and operations connected.",
  answer:
    "Nexsyst builds modular ERP software for Indian mid-market companies. We help sales, purchase, HR, and finance stop losing Tuesday handoffs in WhatsApp and spreadsheets — with a scoped rollout, not a big-bang project.",
  sections: [
    {
      heading: "Our mission",
      body: "Make professional ERP accessible to growing companies: clear modules, India-ready payroll, and implementation that starts where it hurts most.",
    },
    {
      heading: "What we believe",
      body: "One system of record beats five “final” Excel files. Role-based access beats shared passwords. Phased pilots beat multi-year freezes. Accounts can keep Tally while ops run in Nexsyst.",
    },
    {
      heading: "How we work with buyers",
      body: "Share module mix and users. We return a scoped quotation. You pilot two modules. We expand with you. Support coverage and AMC options are available as you grow.",
    },
  ],
}

export const servicesContent = [
  {
    title: "Discovery & quotation",
    body: "Map module mix, users, integrations (including Tally), and go-live windows. Receive a line-itemed commercial outline within one business day in most cases.",
  },
  {
    title: "Implementation & training",
    body: "Configure masters, roles, and workflows. Train the first pod. Run a pilot cycle (sales handoff or payroll) before plant-wide expansion.",
  },
  {
    title: "Tally bridge advisory",
    body: "Define what syncs from Nexsyst operations into Tally so finance stops retyping invoices and stock masters from parallel registers.",
  },
  {
    title: "Ongoing support & AMC",
    body: "Priority support options, enhancements, and success check-ins — especially on Growth and Enterprise plans.",
  },
]
