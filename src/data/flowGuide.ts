import { appShots, type AppShot } from "./appShots"

export type GuideStep = {
  /** Matches a document id in landing/flow.ts */
  id: string
  who: string
  body: string
  points: string[]
  next: string
  shot: AppShot
}

export const orderGuide: GuideStep[] = [
  {
    id: "enquiry",
    who: "Sales executive",
    body: "Every enquiry becomes a card on the sales pipeline. The card carries the customer, the value, the owner and the expected close date, and moves from Lead to Won or Lost.",
    points: [
      "Filter by owner, company, opportunity type or period",
      "Import leads from a file, or export the list",
      "See the value sitting in each stage at the top of the board",
    ],
    next: "Sales asks for a price, so the enquiry goes to costing.",
    shot: appShots.pipeline,
  },
  {
    id: "quotation",
    who: "Costing or sales engineer",
    body: "AI Costing builds the quotation from a bill of materials template and your price catalogue. You answer a guided chat about the make and motor rating, then check the result before it is issued.",
    points: [
      "Start from starter templates, not a blank sheet",
      "See which items have no price before you send the quote",
      "Find old quotations by number, work order or status",
    ],
    next: "The customer accepts, and the card moves to Won.",
    shot: appShots.quotations,
  },
  {
    id: "workorder",
    who: "Production planner",
    body: "When a manufacturing deal is won in CRM, it appears in Manufacturing under the same work order number. Production does not open a second record or type the customer again.",
    points: [
      "Track each panel through design, procurement, manufacturing and testing",
      "Compare progress with the planned end date",
      "Switch to the status wall, production board or Gantt view",
    ],
    next: "Design finalises the bill of materials, so stock can be checked.",
    shot: appShots.workOrders,
  },
  {
    id: "indent",
    who: "Production and the stockist",
    body: "Production sends the bill of materials to the stockist queue. The stockist enters what is on the shelf for each item. What is missing becomes the purchase request.",
    points: [
      "Enter stock item by item, or upload it",
      "See what is in stock and what needs buying, side by side",
      "Buy the shortfall only, not the full list",
    ],
    next: "The purchase request reaches the procurement queue.",
    shot: appShots.stockQueue,
  },
  {
    id: "po",
    who: "Purchase, then the approvers",
    body: "Purchase picks the vendor and raises the order against the work order. It then goes to the approvers you assign. Only the assigned approver can approve it, and the status shows where it is waiting.",
    points: [
      "Follow each order from draft to approval, issue, transit and receipt",
      "Download the order as a PDF once it is approved",
      "Match purchase orders with Tally purchase entries in a report",
    ],
    next: "The order is issued to the vendor and shows up for stores.",
    shot: appShots.purchaseOrders,
  },
  {
    id: "grn",
    who: "Stores",
    body: "Stores opens Receive Goods, finds the order or scans its QR code, and enters the quantity that arrived. If only part of it came, the order stays open as Partially Received.",
    points: [
      "Receive line by line against the original order",
      "Print the goods receipt note once an order is fully received",
      "Send rejected items back through Return to Vendor",
    ],
    next: "Material is in, so the panels can be built and tested.",
    shot: appShots.receiveGoods,
  },
  {
    id: "dispatch",
    who: "Production and stores",
    body: "After testing, the work order moves to Ready for Dispatch and then to Dispatch. Anyone with access can filter the list to see what has left and what is still waiting.",
    points: [
      "One list for finished, waiting and shipped work",
      "Planned dates stay next to the actual status",
      "Sales can answer the customer without calling the shop floor",
    ],
    next: "Accounts knows the order can be billed.",
    shot: appShots.dispatch,
  },
  {
    id: "invoice",
    who: "Accounts",
    body: "Accounts raises the invoice in Tally, as they do today. Tally Sync copies it into Nexsyst, so sales and management can see it without a Tally login.",
    points: [
      "Search invoices by customer, voucher number or work order",
      "Check payment status, receivables and payables",
      "Preview and download the tax invoice PDF",
    ],
    next: "The order is complete, and its papers can be traced back to the work order.",
    shot: appShots.invoices,
  },
]

export const payrollGuide = [
  { id: "muster", body: "HR closes attendance, weekly offs and approved leave for the month." },
  { id: "days", body: "Payroll brings in the muster and corrects payable days before salaries are worked out." },
  { id: "register", body: "The run calculates earnings, PF, ESI, PT and TDS. Finance reviews it, then approves." },
  { id: "payslip", body: "Payslips are released, and each employee opens their own in self-service." },
]

export const teamViews = [
  { team: "Sales", sees: "Whether the order is in design, on the shop floor or shipped." },
  { team: "Production", sees: "What was sold, when it is due and which material is still missing." },
  { team: "Purchase", sees: "What to buy, for which work order, and which approval is pending." },
  { team: "Stores", sees: "Which deliveries to expect and how much of each order is still open." },
  { team: "Accounts", sees: "Which purchase orders match Tally and which invoices are unpaid." },
  { team: "Management", sees: "Pipeline value, work in progress and receivables, without asking for a report." },
]

export const flowFaqs = [
  {
    q: "Do we have to use all eight documents?",
    a: "No. Most teams start with two modules, such as CRM and Purchase Orders, and add more once those work. The flow covers the steps you have switched on.",
  },
  {
    q: "Does Nexsyst replace Tally?",
    a: "No. Your accountant keeps invoicing in Tally. Nexsyst copies the invoices so other teams can see them and match them with purchase orders.",
  },
  {
    q: "What if a vendor delivers only part of an order?",
    a: "Stores enters the quantity that arrived. The purchase order is marked Partially Received and stays on the list until the rest comes in.",
  },
  {
    q: "Who can approve a purchase order?",
    a: "Only the people you assign as approvers. The order shows which stage it is waiting at, and it cannot be downloaded as a PDF while approval is pending.",
  },
  {
    q: "We do not make panels. Will this still fit?",
    a: "The sales, purchase, payroll and Tally steps work for any mid-sized business. The manufacturing step is built around panel and project work, so tell us how you produce and we will say honestly whether it fits.",
  },
  {
    q: "Are these real screens?",
    a: "Yes. They were captured from the Nexsyst app. The customers, vendors, numbers and amounts in them are made up.",
  },
]
