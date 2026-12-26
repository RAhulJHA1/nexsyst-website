/**
 * The document flow shown in the hero, the flow section and the film (film/index.html).
 * Sample data only. Edit here and re-render the film (see README) to keep them in step.
 */
export type FlowField = {
  label: string
  value: string
  /** Number of the earlier document this value comes from */
  from?: string
}

export type FlowDoc = {
  id: string
  name: string
  no: string
  date: string
  lane: string
  /** What happens at this step, one sentence */
  action: string
  note: string
  module: string
  moduleId: string
  fields: FlowField[]
  total?: FlowField
  stamp: string
}

export type FlowTrack = {
  id: "order" | "payroll"
  label: string
  lanes: string[]
  docs: FlowDoc[]
}

const customer = "Kaveri Process Co."
const panel = "Motor control panel"

export const orderFlow: FlowTrack = {
  id: "order",
  label: "Enquiry to invoice",
  lanes: ["Sales", "Production", "Purchase", "Stores", "Accounts"],
  docs: [
    {
      id: "enquiry",
      name: "Enquiry",
      no: "ENQ-1042",
      date: "3 Nov 2026",
      lane: "Sales",
      action: "Sales logs the enquiry.",
      note: "The customer, the requirement and the date they need it by are recorded once, in the CRM pipeline.",
      module: "CRM",
      moduleId: "crm",
      fields: [
        { label: "Customer", value: customer },
        { label: "Item", value: panel },
        { label: "Quantity", value: "4 nos" },
        { label: "Needed by", value: "18 Dec 2026" },
      ],
      stamp: "Qualified",
    },
    {
      id: "quotation",
      name: "Quotation",
      no: "QT-0418",
      date: "5 Nov 2026",
      lane: "Sales",
      action: "The quotation is priced.",
      note: "BOM templates and catalogue prices build the rate, so the quote rests on real component costs.",
      module: "AI Costing",
      moduleId: "aicosting",
      fields: [
        { label: "Customer", value: customer, from: "ENQ-1042" },
        { label: "Item", value: `${panel}, 4 nos`, from: "ENQ-1042" },
        { label: "Rate", value: "₹1,85,000" },
        { label: "GST 18%", value: "₹1,33,200" },
      ],
      total: { label: "Total", value: "₹8,73,200" },
      stamp: "Accepted",
    },
    {
      id: "workorder",
      name: "Work order",
      no: "WO-3107",
      date: "10 Nov 2026",
      lane: "Production",
      action: "Production opens a work order.",
      note: "The shop floor sees what was sold and when it is due. Each panel is tracked from design to dispatch.",
      module: "Manufacturing",
      moduleId: "mfg",
      fields: [
        { label: "Customer", value: customer, from: "QT-0418" },
        { label: "Item", value: `${panel}, 4 nos`, from: "QT-0418" },
        { label: "Due", value: "18 Dec 2026", from: "ENQ-1042" },
        { label: "Stage", value: "Design released" },
      ],
      stamp: "Released",
    },
    {
      id: "indent",
      name: "Material indent",
      no: "IND-0876",
      date: "11 Nov 2026",
      lane: "Production",
      action: "The team asks for material.",
      note: "Stock is checked first. Only the shortfall goes to purchase.",
      module: "Inventory",
      moduleId: "inventory",
      fields: [
        { label: "Work order", value: "WO-3107", from: "WO-3107" },
        { label: "Material", value: "PLC and starter kit" },
        { label: "Required", value: "4 sets" },
        { label: "In stock", value: "1 set" },
      ],
      total: { label: "To buy", value: "3 sets" },
      stamp: "Checked",
    },
    {
      id: "po",
      name: "Purchase order",
      no: "PO-2291",
      date: "12 Nov 2026",
      lane: "Purchase",
      action: "Purchase raises the order.",
      note: "The approver sees the vendor, the rate and the reason for the purchase in one place, then approves it.",
      module: "Purchase Orders",
      moduleId: "po",
      fields: [
        { label: "Vendor", value: "Deccan Controls" },
        { label: "Material", value: "PLC and starter kit, 3 sets", from: "IND-0876" },
        { label: "Rate", value: "₹92,000" },
        { label: "GST 18%", value: "₹49,680" },
      ],
      total: { label: "Total", value: "₹3,25,680" },
      stamp: "Approved",
    },
    {
      id: "grn",
      name: "Goods receipt",
      no: "GRN-1530",
      date: "25 Nov 2026",
      lane: "Stores",
      action: "Stores receives the goods.",
      note: "The receipt is checked against the purchase order, so a short delivery shows up at the gate and not at month end.",
      module: "Inventory",
      moduleId: "inventory",
      fields: [
        { label: "Against", value: "PO-2291", from: "PO-2291" },
        { label: "Vendor", value: "Deccan Controls", from: "PO-2291" },
        { label: "Ordered", value: "3 sets", from: "PO-2291" },
        { label: "Received", value: "3 sets" },
      ],
      stamp: "Received",
    },
    {
      id: "dispatch",
      name: "Dispatch",
      no: "DSP-0964",
      date: "16 Dec 2026",
      lane: "Stores",
      action: "The finished panels ship.",
      note: "Sales can see the order has left, two days ahead of the date the customer asked for.",
      module: "Inventory",
      moduleId: "inventory",
      fields: [
        { label: "Work order", value: "WO-3107", from: "WO-3107" },
        { label: "Customer", value: customer, from: "WO-3107" },
        { label: "Item", value: `${panel}, 4 nos`, from: "WO-3107" },
        { label: "Due", value: "18 Dec 2026", from: "WO-3107" },
      ],
      stamp: "Dispatched",
    },
    {
      id: "invoice",
      name: "Invoice",
      no: "INV-1187",
      date: "16 Dec 2026",
      lane: "Accounts",
      action: "Accounts bills in Tally.",
      note: "The invoice stays in Tally, where your accountant wants it. Tally Sync copies it into Nexsyst for everyone else to see.",
      module: "Tally Sync",
      moduleId: "tally",
      fields: [
        { label: "Customer", value: customer, from: "DSP-0964" },
        { label: "Item", value: `${panel}, 4 nos`, from: "DSP-0964" },
        { label: "Taxable", value: "₹7,40,000", from: "QT-0418" },
        { label: "GST 18%", value: "₹1,33,200", from: "QT-0418" },
      ],
      total: { label: "Total", value: "₹8,73,200", from: "QT-0418" },
      stamp: "Synced",
    },
  ],
}

export const payrollFlow: FlowTrack = {
  id: "payroll",
  label: "Attendance to payslip",
  lanes: ["HR", "Payroll", "Employee"],
  docs: [
    {
      id: "muster",
      name: "Muster roll",
      no: "MR-NOV-26",
      date: "30 Nov 2026",
      lane: "HR",
      action: "HR closes the muster.",
      note: "Attendance, weekly offs and approved leave for the month sit in one roll.",
      module: "HR",
      moduleId: "hr",
      fields: [
        { label: "Employee", value: "A. Verma, E-214" },
        { label: "Present", value: "23 days" },
        { label: "Offs and leave", value: "6 days" },
        { label: "Loss of pay", value: "1 day" },
      ],
      stamp: "Closed",
    },
    {
      id: "days",
      name: "Payable days",
      no: "PD-NOV-26",
      date: "30 Nov 2026",
      lane: "Payroll",
      action: "Payroll confirms the days.",
      note: "Corrections are made here, before any salary is worked out.",
      module: "Payroll",
      moduleId: "payroll",
      fields: [
        { label: "Employee", value: "A. Verma, E-214", from: "MR-NOV-26" },
        { label: "Days in month", value: "30" },
        { label: "Loss of pay", value: "1 day", from: "MR-NOV-26" },
      ],
      total: { label: "Payable", value: "29 days" },
      stamp: "Confirmed",
    },
    {
      id: "register",
      name: "Salary register",
      no: "SR-NOV-26",
      date: "1 Dec 2026",
      lane: "Payroll",
      action: "The salary run is reviewed.",
      note: "PF, ESI, PT and TDS follow the structure you set up. Finance reviews the register before release.",
      module: "Payroll",
      moduleId: "payroll",
      fields: [
        { label: "Payable", value: "29 of 30 days", from: "PD-NOV-26" },
        { label: "Earned", value: "₹40,600" },
        { label: "PF", value: "₹1,800" },
        { label: "PT", value: "₹200" },
      ],
      total: { label: "Net pay", value: "₹38,600" },
      stamp: "Approved",
    },
    {
      id: "payslip",
      name: "Payslip",
      no: "PS-NOV-26-214",
      date: "1 Dec 2026",
      lane: "Employee",
      action: "The payslip is issued.",
      note: "Employees open their own payslip in self-service, so HR does not have to send it.",
      module: "People",
      moduleId: "employee",
      fields: [
        { label: "Employee", value: "A. Verma, E-214", from: "MR-NOV-26" },
        { label: "Earned", value: "₹40,600", from: "SR-NOV-26" },
        { label: "Deductions", value: "₹2,000", from: "SR-NOV-26" },
      ],
      total: { label: "Net pay", value: "₹38,600", from: "SR-NOV-26" },
      stamp: "Issued",
    },
  ],
}

export const flowTracks = [orderFlow, payrollFlow]
