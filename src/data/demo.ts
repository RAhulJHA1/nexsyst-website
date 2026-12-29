import { brand } from "../landing/data"

const API_URL = (import.meta.env.VITE_APP_API_URL as string | undefined) || "https://nekipayhub.com/NexionCRMAPI/api"
const APP_ORIGIN = new URL(brand.loginUrl).origin

export const appUrl = (path: string) => `${APP_ORIGIN}${path}`

export type DemoPerson = {
  /** The part of the user ID before the @. Must match Api/Tenancy/Demo/DemoAccounts.cs in the app. */
  key: string
  name: string
  title: string
  inspect: string[]
}

export const demoPeople: DemoPerson[] = [
  { key: "admin", name: "Aarav Mehta", title: "Managing Director", inspect: ["All modules and dashboards", "Purchase, advance and request approvals", "Company, users and permissions (view only)"] },
  { key: "sales.manager", name: "Priya Nair", title: "Sales Manager", inspect: ["The team's sales pipeline", "Customers and their history", "Calls, meetings and follow-ups"] },
  { key: "sales", name: "Rohan Kulkarni", title: "Sales Executive", inspect: ["Own leads, stage by stage", "Activities due this week", "Own expense claims and their status"] },
  { key: "projects", name: "Karan Malhotra", title: "Project Manager", inspect: ["Projects, tasks and timesheets", "Work orders and panel progress", "Panel costing and quotations"] },
  { key: "purchase", name: "Vikram Singh", title: "Purchase Officer", inspect: ["Purchase orders at every stage", "Vendors, receipts and returns", "Material requests waiting for an order"] },
  { key: "stores", name: "Dev Patel", title: "Store Keeper", inspect: ["Stock and goods receipts", "Assets issued to people", "Visitor gate passes"] },
  { key: "engineer", name: "Sana Sheikh", title: "Automation Engineer", inspect: ["Assigned tasks", "Timesheets, leave and attendance", "Own payslip and expenses"] },
  { key: "hr", name: "Meera Iyer", title: "HR Manager", inspect: ["24 employee records", "Attendance, leave and holidays", "Payroll runs, payslips and letters"] },
  { key: "accounts", name: "Anita Desai", title: "Accounts Manager", inspect: ["Sales and purchase invoices from Tally", "Receivables and payables", "Expense approvals and payroll"] },
]

/** One order in the demo data, in the sequence the work happens. */
export const demoOrder: { step: string; detail: string; who: string }[] = [
  { step: "Lead", detail: "Bluepeak Foods asks for PLC control panels for a bottling line, worth ₹48.5 lakh. The lead is won.", who: "sales" },
  { step: "Work order", detail: "WO1001 opens with its panels, design and test status.", who: "projects" },
  { step: "Project", detail: "Tasks, team and progress for the same order.", who: "projects" },
  { step: "Material request", detail: "The project team asks for drives, enclosures and cables.", who: "stores" },
  { step: "Purchase orders", detail: "Three approved orders to three vendors, each marked WO1001.", who: "purchase" },
  { step: "Goods receipt", detail: "The material arrives, is inspected and goes into stock.", who: "stores" },
  { step: "Sales invoice", detail: "The Tally invoice to Bluepeak Foods names WO1001.", who: "accounts" },
  { step: "Payment due", detail: "₹28.32 lakh is still to be collected, with its due date.", who: "accounts" },
]

/** The shared demo password while the demo is open, or null when it is closed or cannot be reached. */
export async function fetchDemoPassword(signal: AbortSignal): Promise<string | null> {
  try {
    const response = await fetch(`${API_URL}/registration/status`, { signal })
    if (!response.ok) return null
    const { demo } = (await response.json()) as { demo?: { password?: string; accounts?: unknown[] } | null }
    return demo?.accounts?.length && demo.password ? demo.password : null
  } catch {
    return null
  }
}
