export type AppShot = { src: string; title: string; alt: string; width: number; height: number }

const shot = (file: string, height: number, title: string, alt: string): AppShot => ({
  src: `/product/app/${file}.webp`,
  title,
  alt,
  width: 1800,
  height,
})

/** Screens captured from the Nexsyst app running on made-up sample data. */
export const appShots = {
  apps: shot("apps", 900, "The apps home", "Nexsyst apps home with tiles for CRM, Purchase, Payroll, Manufacture, Tally and more"),
  pipeline: shot("crm-pipeline", 1200, "The sales pipeline", "Sales pipeline board with lead, qualified, proposal, negotiation, won and lost columns"),
  quotations: shot("costing-quotations", 720, "Saved quotations", "Saved quotations list showing quote number, work order, status, motor rating and total"),
  workOrders: shot("work-orders", 1050, "The work order list", "Work order list with customer, status, panel count, progress and planned end date"),
  stockQueue: shot("stock-queue", 585, "The stockist queue", "Stockist queue listing three work orders that are waiting for a stock check"),
  purchaseOrders: shot("purchase-orders", 1200, "The purchase order list", "Purchase order list with vendor, work order, amount, approval and delivery status"),
  receiveGoods: shot("receive-goods", 855, "Receive Goods", "Receive Goods screen listing issued purchase orders with a Receive button on each"),
  dispatch: shot("dispatch-list", 975, "Work orders at dispatch", "Work order list filtered to the dispatch stage, all at 100 percent progress"),
  invoices: shot("sales-invoices", 1200, "The sales invoice report", "Sales invoice report with invoice value, tax, monthly chart and top customers"),
  payroll: shot("payroll-runs", 540, "Payroll runs", "Payroll runs for September, October and November 2026 with employees, net pay and status"),
  business: shot("business-dashboard", 1200, "The business dashboard", "Business dashboard with monthly sales, purchase, receipt and payment totals and a bar chart"),
  receivables: shot("receivables", 1200, "Accounts receivable", "Accounts receivable with total due, overdue amount, ageing chart and customers with follow-up dates"),
  expenses: shot("expense-dashboard", 990, "The expense dashboard", "Expense dashboard with claimed and paid amounts and the approval pipeline"),
  assets: shot("asset-register", 750, "The asset register", "Asset register with category, serial number, status, custodian and book value"),
  visitors: shot("visitor-dashboard", 1200, "The visitor dashboard", "Visitor dashboard with visitors today, people inside, approvals and visits by department"),
  employees: shot("employees", 870, "The employee list", "Employee list with code, designation, department, location, manager and status"),
  leave: shot("leave", 1200, "Leave management", "Leave page with open requests, approvals, leave balances and upcoming holidays"),
} satisfies Record<string, AppShot>

/** Which screen stands for each module page. */
export const moduleShot: Partial<Record<string, keyof typeof appShots>> = {
  crm: "pipeline",
  aicosting: "quotations",
  mfg: "workOrders",
  po: "purchaseOrders",
  tally: "receivables",
  payroll: "payroll",
  hr: "employees",
  employee: "leave",
  expense: "expenses",
  inventory: "receiveGoods",
  eam: "assets",
  gatepass: "visitors",
}
