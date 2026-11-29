export type ResourceArticle = {
  slug: string
  title: string
  description: string
  /** ~8 min read style */
  readMinutes: number
  datePublished: string
  category: string
  /** Answer-engine first paragraph */
  answer: string
  sections: { heading: string; body: string[]; bullets?: string[] }[]
  faqs: { q: string; a: string }[]
  relatedSlugs: string[]
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "what-is-nexsyst",
    title: "What is Nexsyst? Mid-market ERP for CRM, purchase & payroll",
    description:
      "Nexsyst is a mid-market ERP workspace that connects CRM, purchase orders, HR, India payroll, and Tally handoffs in one system of record.",
    readMinutes: 7,
    datePublished: "2026-11-01",
    category: "Overview",
    answer:
      "Nexsyst is a mid-market business ERP for Indian companies that need CRM, purchase orders, HR, payroll, expense, inventory, and Tally sync in one workspace — so sales, stores, and finance stop rebuilding the same data in WhatsApp and Excel.",
    sections: [
      {
        heading: "Who Nexsyst is for",
        body: [
          "Nexsyst is built for mid-market manufacturers, trading firms, and industrial service companies that have outgrown spreadsheets but do not want a multi-year mega-ERP project.",
          "Typical buyers start with two modules — often CRM + Purchase, or HR + Payroll — then expand once handoffs are proven.",
        ],
        bullets: [
          "Sales teams that need a shared pipeline and customer record",
          "Purchase teams stuck approving POs in chat threads",
          "HR / payroll teams rebuilding month-end from muster Excel files",
          "Finance teams reconciling ops data into Tally manually",
        ],
      },
      {
        heading: "What modules are included",
        body: [
          "The Nexsyst suite covers CRM, Purchase Orders, Tally Sync, HR, People self-service, Payroll, Expense, Inventory, Asset Management, Gate Pass, Manufacturing workflows, and AI Costing — each with its own deep-dive page on this site.",
        ],
      },
      {
        heading: "How Nexsyst differs from spreadsheets",
        body: [
          "Spreadsheets are flexible until three departments edit the same truth. Nexsyst keeps one employee master, one vendor list, and one opportunity record so Tuesday handoffs stay inside the product.",
          "Approvals, role-based access, and audit-friendly registers replace “latest version” file names.",
        ],
      },
      {
        heading: "How to evaluate Nexsyst",
        body: [
          "Share your module mix, approximate users, and go-live window via the contact or quotation path. Nexsyst replies with a scoped commercial outline — usually within one business day.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Nexsyst a full ERP?",
        a: "Nexsyst is a modular mid-market ERP workspace. You can start with two modules and expand — it is not an all-or-nothing plant-wide rollout.",
      },
      {
        q: "Does Nexsyst support Indian payroll?",
        a: "Yes. Payroll is designed for India-based runs including attendance-linked pay and statutory structures such as PF, ESI, PT, and TDS configured during implementation.",
      },
      {
        q: "Where can I log in?",
        a: "Customer login is available from the top bar of nexsyst.in, or ask your admin for your organisation’s app URL.",
      },
    ],
    relatedSlugs: ["crm-to-purchase-handoff", "india-payroll-checklist", "nexsyst-vs-spreadsheets"],
  },
  {
    slug: "crm-to-purchase-handoff",
    title: "CRM to purchase handoff: stop WhatsApp PO chaos",
    description:
      "How mid-market teams connect CRM wins to purchase demand without retyping deals into WhatsApp or Excel.",
    readMinutes: 9,
    datePublished: "2026-11-05",
    category: "O2C",
    answer:
      "A clean CRM-to-purchase handoff means won opportunities create visible demand for procurement in the same system — not a WhatsApp forward of a screenshot. Nexsyst keeps pipeline values, customers, and PO registers on one record trail.",
    sections: [
      {
        heading: "Why handoffs break",
        body: [
          "Sales closes a deal in a CRM board. Purchase still waits for a chat message. Quantity, delivery date, and vendor preference get lost — then finance reconciles three versions at month-end.",
        ],
      },
      {
        heading: "What a healthy handoff looks like",
        body: [
          "Opportunity stage changes are visible to purchase. Customer and line context travel with the request. Approvals happen in-product with status anyone can check.",
        ],
        bullets: [
          "One customer master for sales and vendors linked for purchase",
          "PO create → approve → receive without leaving the workspace",
          "Deal values that inform demand without re-keying rupees",
          "Activity / log history when something slips",
        ],
      },
      {
        heading: "How Nexsyst approaches it",
        body: [
          "Nexsyst CRM tracks leads, opportunities, and activities. Purchase Orders manage raise, approve, and receiving. Teams share the same shell and permissions model so handoffs stay inside Nexsyst instead of parallel Excel.",
        ],
      },
      {
        heading: "Implementation tip",
        body: [
          "Pilot CRM + Purchase first with a single sales pod and one stores owner. Prove the Tuesday path before rolling out plant-wide.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we keep Excel for a while?",
        a: "Yes during discovery. The goal of the pilot is to retire the WhatsApp/Excel handoff for the modules you go live with — not every spreadsheet on day one.",
      },
      {
        q: "Does purchase need full CRM access?",
        a: "No. Role-based access lets purchase see demand-relevant records without exposing the entire pipeline.",
      },
    ],
    relatedSlugs: ["what-is-nexsyst", "tally-erp-integration", "nexsyst-vs-spreadsheets"],
  },
  {
    slug: "india-payroll-checklist",
    title: "India payroll checklist: attendance to payslip",
    description:
      "A practical checklist for mid-market India payroll — muster, payable days, PF/ESI/PT/TDS, and salary register export.",
    readMinutes: 10,
    datePublished: "2026-11-08",
    category: "H2R",
    answer:
      "An India-ready payroll run starts from clean attendance (payable days and LOP), applies the right CTC structure and statutory deductions (PF, ESI, PT, TDS), then produces payslips and a salary register finance can trust — without rebuilding the month in Excel.",
    sections: [
      {
        heading: "Before you run payroll",
        body: ["Confirm these inputs are locked for the period:"],
        bullets: [
          "Employee master and reporting managers are current",
          "Muster / attendance imported or captured",
          "Payable days and LOP reviewed",
          "New joiners, exits, and salary revisions posted",
          "Advances / recoveries agreed with HR",
        ],
      },
      {
        heading: "Statutory structures",
        body: [
          "Indian mid-market payroll typically configures PF, ESI, professional tax, and TDS based on location and eligibility. Exact rules are set during implementation — do not copy another company’s structure blindly.",
        ],
      },
      {
        heading: "Outputs finance expects",
        body: [
          "Payslips for employees, a salary register for accounts, and clear totals that reconcile to bank payout files. Exports should be repeatable every month.",
        ],
      },
      {
        heading: "How Nexsyst helps",
        body: [
          "Nexsyst Payroll is built for attendance-linked runs and Indian statutory structures. Pair it with HR / People modules so muster and employee data stay in the same workspace.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we start payroll without CRM?",
        a: "Yes. Many buyers pilot HR + Payroll first, then add CRM or Purchase later.",
      },
      {
        q: "Does Nexsyst replace your CA?",
        a: "No. Nexsyst operationalises payroll runs and registers. Your finance/CA still owns filings and advisory.",
      },
    ],
    relatedSlugs: ["what-is-nexsyst", "erp-implementation-roadmap", "nexsyst-vs-spreadsheets"],
  },
  {
    slug: "tally-erp-integration",
    title: "Tally and ERP: keep ops and accounts aligned",
    description:
      "Why mid-market teams bridge ERP operations to Tally — and how Nexsyst Tally sync reduces parallel books.",
    readMinutes: 8,
    datePublished: "2026-11-10",
    category: "R2R",
    answer:
      "Tally remains the books of account for many Indian SMEs. An ERP like Nexsyst should feed operational truth (invoices, stock masters, finance views) into Tally — not force accounts to retype everything from purchase and sales registers.",
    sections: [
      {
        heading: "The parallel-books problem",
        body: [
          "Ops runs POs and stock in one tool. Accounts keep Tally. Month-end becomes a reconciliation project instead of a review.",
        ],
      },
      {
        heading: "What “good” sync looks like",
        body: [
          "Masters stay consistent. Operational documents that belong in accounts are bridged on a defined cadence. Exceptions are visible — not buried in email.",
        ],
      },
      {
        heading: "Nexsyst Tally Sync",
        body: [
          "Nexsyst includes a Tally Sync module to bridge invoices, stock masters, and finance views so ops and accounts stop maintaining fully parallel books. Scope is confirmed during quotation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do we have to leave Tally?",
        a: "No. Many Nexsyst buyers keep Tally for accounting and use Nexsyst for CRM, purchase, HR, and payroll operations.",
      },
      {
        q: "Is sync real-time?",
        a: "Cadence depends on your deployment and Tally setup. Discovery clarifies what moves automatically vs. what stays review-based.",
      },
    ],
    relatedSlugs: ["crm-to-purchase-handoff", "what-is-nexsyst", "erp-implementation-roadmap"],
  },
  {
    slug: "nexsyst-vs-spreadsheets",
    title: "Nexsyst vs spreadsheets: when to switch",
    description:
      "Signs your mid-market team has outgrown Excel and WhatsApp — and how a modular ERP like Nexsyst reduces risk.",
    readMinutes: 8,
    datePublished: "2026-11-12",
    category: "Buying guide",
    answer:
      "Switch from spreadsheets when three or more roles edit the same operational truth weekly, approvals hide in chat, and month-end needs a rebuild. Nexsyst replaces those fragile handoffs with one workspace while letting you pilot two modules first.",
    sections: [
      {
        heading: "Warning signs",
        body: [],
        bullets: [
          "“Final_v7_really_final.xlsx” is a real file name",
          "PO status lives in WhatsApp",
          "Payroll is rebuilt from muster every month",
          "New joiners cannot find the process — only the person",
          "Auditors ask for trails you cannot produce quickly",
        ],
      },
      {
        heading: "What not to do",
        body: [
          "Do not buy a 40-module suite on day one. Do not freeze every Excel file overnight. Pilot the two workflows that hurt most.",
        ],
      },
      {
        heading: "A sensible path with Nexsyst",
        body: [
          "Map CRM→Purchase or Attendance→Payroll. Quote users and modules. Train one pod. Measure cycle time and error rate. Expand after proof.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will we lose Excel exports?",
        a: "No. Registers and exports remain useful. The difference is the system of record is Nexsyst, not the spreadsheet.",
      },
    ],
    relatedSlugs: ["erp-implementation-roadmap", "what-is-nexsyst", "crm-to-purchase-handoff"],
  },
  {
    slug: "erp-implementation-roadmap",
    title: "ERP implementation roadmap for mid-market teams",
    description:
      "A phased ERP rollout roadmap: discover, pilot two modules, train, go live, then expand — without a multi-year freeze.",
    readMinutes: 11,
    datePublished: "2026-11-15",
    category: "Implementation",
    answer:
      "A mid-market ERP roadmap should be phased: discover pain and users, pilot two modules, train a pod, go live with success criteria, then expand. Nexsyst is quoted and implemented on that scoped path — not a big-bang cutover.",
    sections: [
      {
        heading: "Phase 1 — Discover",
        body: [
          "List the Tuesday failures (handoffs, approvals, payroll rebuilds). Count users by role. Pick the first two modules.",
        ],
      },
      {
        heading: "Phase 2 — Quote & design",
        body: [
          "Get a line-itemed quotation. Confirm masters (employees, vendors, customers). Agree go-live window and data migration scope.",
        ],
      },
      {
        heading: "Phase 3 — Pilot",
        body: [
          "Run one sales pod or one payroll cycle in Nexsyst beside the old path. Fix gaps. Document SOPs inside the product.",
        ],
      },
      {
        heading: "Phase 4 — Expand",
        body: [
          "Add Inventory, Expense, Tally Sync, or Manufacturing once the first handoff is trusted. Keep change management lighter because roles already know the shell.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a pilot take?",
        a: "It depends on data readiness and module mix. Many mid-market pilots are scoped in weeks, not years — your quotation includes the proposed window.",
      },
      {
        q: "Who owns success criteria?",
        a: "Jointly: your operations owner + Nexsyst implementation. Examples: PO cycle time, on-time payroll, or zero WhatsApp PO approvals for the pilot team.",
      },
    ],
    relatedSlugs: ["what-is-nexsyst", "india-payroll-checklist", "nexsyst-vs-spreadsheets"],
  },
]

export function getResource(slug: string) {
  return resourceArticles.find((a) => a.slug === slug)
}
