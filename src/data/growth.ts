export const levers = [
  {
    title: "Money customers owe you",
    leak: "Follow-ups depend on memory, so old bills get older.",
    help: "See dues by age, record promises and send reminders.",
    moduleId: "tally",
    link: "Tally Sync",
  },
  {
    title: "Purchases nobody planned",
    leak: "Orders go out first and are questioned later.",
    help: "Each order waits for its approver, with the vendor, rate and work order shown.",
    moduleId: "po",
    link: "Purchase Orders",
  },
  {
    title: "Stock you forgot you had",
    leak: "Teams buy material that is already on the shelf.",
    help: "The store answers first, and only the shortfall is bought.",
    moduleId: "inventory",
    link: "Inventory",
  },
  {
    title: "Quotes priced too low",
    leak: "Old rates and missing items eat into the margin.",
    help: "Build from your current price list and see missing prices before you issue.",
    moduleId: "aicosting",
    link: "AI Costing",
  },
  {
    title: "Deliveries that slip",
    leak: "A late job is also a late invoice.",
    help: "Track each work order against its planned date and act on delays early.",
    moduleId: "mfg",
    link: "Manufacturing",
  },
  {
    title: "Hours spent retyping",
    leak: "The same data is entered by sales, purchase, HR and accounts.",
    help: "Teams share one record, from attendance to payslip and from order to dispatch.",
    moduleId: "payroll",
    link: "Payroll",
  },
]

export const weeklyQuestions = [
  { ask: "Which customers are overdue, and what did they promise?", where: "Accounts receivable", module: "Tally Sync", moduleId: "tally" },
  { ask: "What must we pay soon?", where: "Accounts payable", module: "Tally Sync", moduleId: "tally" },
  { ask: "Which orders are likely to close this month?", where: "Sales pipeline", module: "CRM", moduleId: "crm" },
  { ask: "Which purchases are waiting for approval?", where: "Purchase order list", module: "Purchase Orders", moduleId: "po" },
  { ask: "Which jobs are late and cannot be billed?", where: "Status wall", module: "Manufacturing", moduleId: "mfg" },
  { ask: "How much are teams claiming, and on which jobs?", where: "Expense dashboard", module: "Expense", moduleId: "expense" },
]

export const growthFaqs = [
  {
    q: "Do you guarantee savings?",
    a: "No. The result depends on your starting point and on how well your team uses the system. We help you pick a number to watch, such as overdue receivables, and compare it before and after.",
  },
  {
    q: "Which module should we start with?",
    a: "Start where money is stuck. If customers pay late, begin with Tally Sync. If spending is hard to control, begin with Purchase Orders. If month end is slow, begin with HR and Payroll.",
  },
  {
    q: "Will it replace our accountant or Tally?",
    a: "No. Your accountant keeps working in Tally. Nexsyst gives other teams the numbers they need and keeps the documents behind them.",
  },
  {
    q: "What will it cost?",
    a: "It depends on modules, users and setup work. Indicative plans are on the homepage, and your quotation lists every line.",
  },
]
