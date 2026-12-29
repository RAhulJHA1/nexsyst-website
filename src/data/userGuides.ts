// Made by guides/build.mjs. Do not edit: change guides/content.ts and run "npm run guides".
export type UserGuide = {
  number: string
  slug: string
  category: string
  icon: string
  title: string
  description: string
  keywords: string
  file: string
  pages: number
  bytes: number
}

export const guidesUpdated = "2026-12-29"

export const userGuides: UserGuide[] = [
  {
    "number": "01",
    "slug": "sign-in-and-navigation",
    "category": "Getting started",
    "icon": "LayoutGrid",
    "title": "Sign in and find your way",
    "description": "Log in, open an app, change your password and find your notifications.",
    "keywords": "login password apps home profile notifications signature start",
    "file": "/guides/01-sign-in-and-navigation.pdf",
    "pages": 2,
    "bytes": 713337
  },
  {
    "number": "02",
    "slug": "sales-pipeline",
    "category": "Sales",
    "icon": "TrendingUp",
    "title": "Leads and the sales pipeline",
    "description": "Add a lead, move it through the stages and see what is likely to close.",
    "keywords": "crm lead opportunity deal stage won lost forecast sales report export",
    "file": "/guides/02-sales-pipeline.pdf",
    "pages": 3,
    "bytes": 1126883
  },
  {
    "number": "03",
    "slug": "customers",
    "category": "Sales",
    "icon": "Users",
    "title": "Customers",
    "description": "Add a customer, get it approved and import a list from a file.",
    "keywords": "crm customer company contact gst pan approve import csv",
    "file": "/guides/03-customers.pdf",
    "pages": 2,
    "bytes": 839298
  },
  {
    "number": "04",
    "slug": "ai-costing-quotations",
    "category": "Sales",
    "icon": "Calculator",
    "title": "Quotations with AI Costing",
    "description": "Answer questions in a chat, get a costed bill of materials and issue the quote.",
    "keywords": "quote quotation costing bom dol starter motor ai chat price",
    "file": "/guides/04-ai-costing-quotations.pdf",
    "pages": 3,
    "bytes": 1061238
  },
  {
    "number": "05",
    "slug": "price-catalog",
    "category": "Sales",
    "icon": "Layers",
    "title": "Price catalog",
    "description": "Load a supplier price list and make it the one new quotations use.",
    "keywords": "price list catalog pdf csv make supplier activate costing",
    "file": "/guides/05-price-catalog.pdf",
    "pages": 2,
    "bytes": 695599
  },
  {
    "number": "06",
    "slug": "purchase-orders",
    "category": "Purchase & stores",
    "icon": "ShoppingCart",
    "title": "Purchase orders",
    "description": "Raise an order, send it for approval, download the PDF and amend it later.",
    "keywords": "po purchase order vendor approve hod rm amend pdf excel submit",
    "file": "/guides/06-purchase-orders.pdf",
    "pages": 3,
    "bytes": 1028090
  },
  {
    "number": "07",
    "slug": "receive-goods-and-returns",
    "category": "Purchase & stores",
    "icon": "PackageCheck",
    "title": "Receive goods and returns",
    "description": "Book a delivery against its order, record problems and send items back.",
    "keywords": "grn gtn goods receipt store delivery partial reject return vendor qr scan",
    "file": "/guides/07-receive-goods-and-returns.pdf",
    "pages": 2,
    "bytes": 823126
  },
  {
    "number": "08",
    "slug": "stock-check-and-purchase-request",
    "category": "Purchase & stores",
    "icon": "ClipboardCheck",
    "title": "Stock check and purchase request",
    "description": "Answer a stock check for a work order and buy only what is missing.",
    "keywords": "stockist queue bom shortage pr purchase request procurement material",
    "file": "/guides/08-stock-check-and-purchase-request.pdf",
    "pages": 2,
    "bytes": 670237
  },
  {
    "number": "09",
    "slug": "po-and-tally-report",
    "category": "Purchase & stores",
    "icon": "Scale",
    "title": "PO and Tally report",
    "description": "Compare each order with the purchase bill in Tally and find the differences.",
    "keywords": "match tally purchase bill over billing less billing difference reconciliation",
    "file": "/guides/09-po-and-tally-report.pdf",
    "pages": 2,
    "bytes": 925369
  },
  {
    "number": "10",
    "slug": "work-orders",
    "category": "Production",
    "icon": "Factory",
    "title": "Work orders and panels",
    "description": "Take a won order through design, build, testing and dispatch.",
    "keywords": "manufacturing production panel design bom fat qc dispatch wo gantt",
    "file": "/guides/10-work-orders.pdf",
    "pages": 3,
    "bytes": 878009
  },
  {
    "number": "11",
    "slug": "production-board-and-status-wall",
    "category": "Production",
    "icon": "Monitor",
    "title": "Production Board and Status Wall",
    "description": "See the stage of every panel and show deliveries on a shop-floor screen.",
    "keywords": "board status wall calendar tv full screen late delivery panel stage",
    "file": "/guides/11-production-board-and-status-wall.pdf",
    "pages": 3,
    "bytes": 1248261
  },
  {
    "number": "12",
    "slug": "employee-records",
    "category": "People & payroll",
    "icon": "UserCog",
    "title": "Employee records",
    "description": "Add an employee, set the reporting manager and read the organization chart.",
    "keywords": "hr employee master add import reporting manager organisation organization chart",
    "file": "/guides/12-employee-records.pdf",
    "pages": 3,
    "bytes": 1548375
  },
  {
    "number": "13",
    "slug": "offer-and-hr-letters",
    "category": "People & payroll",
    "icon": "FileSignature",
    "title": "Offer and HR letters",
    "description": "Create, approve and issue offer, appointment and experience letters.",
    "keywords": "offer loi appointment experience relieving letter hr hire candidate pdf",
    "file": "/guides/13-offer-and-hr-letters.pdf",
    "pages": 2,
    "bytes": 844120
  },
  {
    "number": "14",
    "slug": "leave",
    "category": "People & payroll",
    "icon": "CalendarDays",
    "title": "Leave",
    "description": "Check your balance, apply for leave, cancel it and approve your team's requests.",
    "keywords": "leave apply balance holiday comp-off approve casual sick earned cancel",
    "file": "/guides/14-leave.pdf",
    "pages": 3,
    "bytes": 1505418
  },
  {
    "number": "15",
    "slug": "my-pay-and-advances",
    "category": "People & payroll",
    "icon": "IndianRupee",
    "title": "My payslips, CTC and advances",
    "description": "Download payslips and your CTC statement, or ask for an advance or a loan.",
    "keywords": "payslip salary slip ctc annexure advance loan emi self service",
    "file": "/guides/15-my-pay-and-advances.pdf",
    "pages": 2,
    "bytes": 961864
  },
  {
    "number": "16",
    "slug": "monthly-payroll-run",
    "category": "People & payroll",
    "icon": "Wallet",
    "title": "Monthly payroll run",
    "description": "Bring in attendance, calculate, approve and release payslips for a month.",
    "keywords": "payroll salary run muster calculate pf esi tds pt bank file payslip release finance",
    "file": "/guides/16-monthly-payroll-run.pdf",
    "pages": 4,
    "bytes": 1778862
  },
  {
    "number": "17",
    "slug": "submit-an-expense-claim",
    "category": "Finance",
    "icon": "Receipt",
    "title": "Submit an expense claim",
    "description": "Add your trip, bills and work order, submit the claim and follow it to payment.",
    "keywords": "expense claim travel bill receipt reimbursement conveyance daily allowance",
    "file": "/guides/17-submit-an-expense-claim.pdf",
    "pages": 2,
    "bytes": 814849
  },
  {
    "number": "18",
    "slug": "expense-approvals-and-rules",
    "category": "Finance",
    "icon": "BadgeCheck",
    "title": "Expense approvals and rules",
    "description": "Decide claims, deduct amounts, mark them paid and set category limits.",
    "keywords": "expense approve reject refer back mark paid category limit rate hod delegate",
    "file": "/guides/18-expense-approvals-and-rules.pdf",
    "pages": 3,
    "bytes": 1541827
  },
  {
    "number": "19",
    "slug": "business-dashboard-and-invoices",
    "category": "Finance",
    "icon": "ChartColumn",
    "title": "Business Dashboard and invoices",
    "description": "Read monthly sales, purchases and cash, then find and download any invoice.",
    "keywords": "tally dashboard sales invoice purchase receipt payment report pdf sync",
    "file": "/guides/19-business-dashboard-and-invoices.pdf",
    "pages": 3,
    "bytes": 1560147
  },
  {
    "number": "20",
    "slug": "receivables-and-payables",
    "category": "Finance",
    "icon": "HandCoins",
    "title": "Receivables and payables",
    "description": "See who owes you, send reminders and keep a record of promised dates.",
    "keywords": "outstanding overdue ageing collection reminder whatsapp email follow-up payable vendor",
    "file": "/guides/20-receivables-and-payables.pdf",
    "pages": 3,
    "bytes": 1579680
  },
  {
    "number": "21",
    "slug": "stock-report",
    "category": "Finance",
    "icon": "Boxes",
    "title": "Stock report",
    "description": "Check closing quantity and value by stock group, item and godown.",
    "keywords": "stock inventory closing value quantity group godown hsn tally",
    "file": "/guides/21-stock-report.pdf",
    "pages": 2,
    "bytes": 875274
  },
  {
    "number": "22",
    "slug": "asset-register",
    "category": "Assets & visitors",
    "icon": "HardDrive",
    "title": "Asset register",
    "description": "Register assets, import a list and see warranties that end soon.",
    "keywords": "eam asset laptop tool register import csv warranty depreciation maintenance",
    "file": "/guides/22-asset-register.pdf",
    "pages": 3,
    "bytes": 1304804
  },
  {
    "number": "23",
    "slug": "assign-and-return-assets",
    "category": "Assets & visitors",
    "icon": "ArrowLeftRight",
    "title": "Assign and return assets",
    "description": "Hand an asset to an employee, confirm receipt and take it back.",
    "keywords": "asset assign handover accept release return my assets offboarding clearance",
    "file": "/guides/23-assign-and-return-assets.pdf",
    "pages": 2,
    "bytes": 792627
  },
  {
    "number": "24",
    "slug": "visitor-gate-pass",
    "category": "Assets & visitors",
    "icon": "ShieldCheck",
    "title": "Visitor gate pass",
    "description": "Request a pass for a visitor and approve it before they arrive.",
    "keywords": "visitor gate pass request approve vendor client contractor qr",
    "file": "/guides/24-visitor-gate-pass.pdf",
    "pages": 3,
    "bytes": 1245738
  },
  {
    "number": "25",
    "slug": "security-desk",
    "category": "Assets & visitors",
    "icon": "ScanLine",
    "title": "Security Desk",
    "description": "Check visitors in and out at the gate with a QR code or pass number.",
    "keywords": "security guard gate qr scan check in check out visitor badge parking",
    "file": "/guides/25-security-desk.pdf",
    "pages": 2,
    "bytes": 713019
  }
]
