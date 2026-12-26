/** Long-form copy for /modules/:id. Every feature here exists in the app; do not add results we cannot prove. */
export type Point = { title: string; body: string }
export type ModuleContent = {
  headline: string
  lead: string
  money: Point[]
  changes: { before: string; after: string }[]
  steps: Point[]
  features: Point[]
  roles: { who: string; gets: string }[]
  works: { id: string; why: string }[]
  faqs: { q: string; a: string }[]
}

const p = (title: string, body: string): Point => ({ title, body })
const c = (before: string, after: string) => ({ before, after })
const r = (who: string, gets: string) => ({ who, gets })
const w = (id: string, why: string) => ({ id, why })
const f = (q: string, a: string) => ({ q, a })

export const moduleContent: Record<string, ModuleContent> = {
  crm: {
    headline: "Know which deals will bring in money, and when",
    lead: "Keep every enquiry, customer and follow-up in one pipeline. See the value at each stage, who owns it and when it should close.",
    money: [
      p("Fewer lost enquiries", "Each lead has an owner and an expected close date, so a good enquiry does not sit in one person's inbox."),
      p("A forecast you can plan with", "Stage totals and probability show what is likely to close. Purchase and finance can plan cash around it."),
      p("Faster start after a win", "A won manufacturing deal carries on under the same work order number, so the job starts without a second round of typing."),
    ],
    changes: [
      c("Leads live in personal Excel files and phones", "All leads sit on one board with an owner"),
      c("The sales review depends on what people remember", "The pipeline shows value, stage and age"),
      c("Production hears about an order days later", "A won deal appears in Manufacturing"),
    ],
    steps: [
      p("Add the lead", "Type it in or import a list. Record the company, value, type and expected close date."),
      p("Approve the customer", "A new customer goes to the reporting manager and then an admin before it becomes active."),
      p("Move the deal", "Drag the card from Lead to Qualified, Proposal, Negotiation and Won. Every change is logged."),
      p("Hand it over", "Won work moves on to production with its work order number."),
    ],
    features: [
      p("Pipeline board", "Drag cards between stages and see the count and value of each one."),
      p("Customer list", "Company, contact, GST number, industry and last contact in one record."),
      p("Activities", "Plan calls, meetings and tasks against a customer or a deal, with comments."),
      p("Lead report", "Filter by owner, company, stage or period, then export the result."),
      p("Sales order dashboard", "Compare won orders, shipped value and what is still to be shipped."),
      p("Controlled access", "Sales people see their own records and their team's. Admins see everything."),
    ],
    roles: [
      r("Sales executive", "A clear list of deals to move today."),
      r("Sales manager", "The team's pipeline without asking for a sheet."),
      r("Business owner", "Expected order value by stage and month."),
    ],
    works: [w("aicosting", "Prepare the quotation"), w("mfg", "Build what was sold"), w("tally", "See the invoice and payment")],
    faqs: [
      f("Can we bring in our existing leads?", "Yes. You can import a list, and older lead data can be moved across during setup."),
      f("Can one sales person see another's deals?", "Not by default. People see their own records and those of the people who report to them."),
      f("Do we need the other modules to use CRM?", "No. CRM works alone. The hand-over to production needs the Manufacturing module."),
    ],
  },
  po: {
    headline: "Approve every purchase before the money is committed",
    lead: "Raise, approve, receive and check purchase orders in one place, then compare them with what was billed in Tally.",
    money: [
      p("Stop surprise spending", "An order goes to the assigned approver before it reaches the vendor, with the vendor, rate and work order in view."),
      p("Pay for what arrived", "Stores records the received quantity against each line, so a short delivery is visible before the bill is paid."),
      p("Find billing differences", "The PO report shows where Tally billing is over or under the order amount."),
    ],
    changes: [
      c("Approvals wait in WhatsApp chats", "The order shows whose approval is pending"),
      c("Accounts asks stores if material came", "Received quantity is on the order"),
      c("Wrong bills are found at audit time", "Differences show in the PO and Tally report"),
    ],
    steps: [
      p("Raise the order", "Choose the vendor, add items, taxes and terms, and link the work order."),
      p("Get approval", "The assigned approvers review it. Only they can approve or reject it."),
      p("Receive the goods", "Stores enters full or partial quantities, or scans the QR code on the order."),
      p("Match the bill", "Compare the order with Tally purchase entries, then close it."),
    ],
    features: [
      p("Approval chain", "Reporting manager, department head and purchase admin stages, with a status history."),
      p("Vendor list", "Contacts, GST details and order history for each supplier."),
      p("Partial receipts", "An order stays open until the balance quantity arrives."),
      p("Return to vendor", "Record rejected or wrong items that go back."),
      p("PO PDF", "Download the approved order with your company details and signatures."),
      p("PO and Tally report", "See matched orders, over-billing and under-billing for any period."),
    ],
    roles: [
      r("Purchase executive", "One list of drafts, approvals and deliveries."),
      r("Approver", "The facts needed to say yes or no."),
      r("Accounts", "Proof of order and receipt before payment."),
    ],
    works: [w("mfg", "Shortfalls become purchase requests"), w("tally", "Match orders with purchase bills"), w("crm", "Trace a purchase to the order it serves")],
    faqs: [
      f("Can we decide who approves?", "Yes. You assign the approvers, and only the assigned person can approve at each stage."),
      f("What happens with a part delivery?", "The order is marked Partially Received and stays on the stores list until the rest arrives."),
      f("Does it replace purchase entry in Tally?", "No. Accounts continues in Tally. Nexsyst compares the two and shows the differences."),
    ],
  },
  tally: {
    headline: "See your cash position without opening Tally",
    lead: "Copy invoices, payments and stock from Tally into Nexsyst, so owners and managers can see sales, dues and overdue bills in one place.",
    money: [
      p("Collect sooner", "See who owes you, sorted by how late they are. Record promised dates and send a WhatsApp or email reminder from the same screen."),
      p("Plan your payments", "Payables show what you owe and when it falls due, so you can keep cash ready for it."),
      p("Decide from one set of numbers", "Sales, purchases, receipts, payments, expenses and lead value sit side by side, month by month."),
    ],
    changes: [
      c("The owner calls accounts for every figure", "The owner opens the business dashboard"),
      c("Payment follow-ups live in a notebook", "Notes and promised dates stay with the customer"),
      c("Sales does not know a customer has not paid", "Sales can look up the payment status"),
    ],
    steps: [
      p("Connect Tally", "We link Nexsyst to your Tally system during setup."),
      p("Sync the data", "Bring in sales, purchase, credit and debit notes, receipts and payments."),
      p("Review the dues", "Open receivables or payables and check the ageing by customer or vendor."),
      p("Follow up", "Send the reminder, note the promise and set the next follow-up date."),
    ],
    features: [
      p("Business dashboard", "Month-on-month totals. Select a figure to see the entries behind it."),
      p("Receivables and payables", "Ageing of 1 to 30, 31 to 60, 61 to 90 and over 90 days."),
      p("Follow-up record", "Notes, promised dates and next follow-up for each party."),
      p("Due-date alerts", "Daily emails about bills that are coming due or are overdue, if you switch them on."),
      p("Invoice reports", "Search by party, voucher or work order, and download the PDF."),
      p("Stock report", "Closing quantity and value by Tally stock group."),
    ],
    roles: [
      r("Business owner", "Cash, dues and sales on one page."),
      r("Accounts", "Fewer calls asking for a balance."),
      r("Sales", "Payment status before the next visit."),
    ],
    works: [w("po", "Compare orders with bills"), w("crm", "Set lead value beside actual sales"), w("expense", "Include expenses in the monthly view")],
    faqs: [
      f("Do we have to leave Tally?", "No. Tally stays your accounting system. Nexsyst reads from it, so more people can see the numbers."),
      f("Is the data live?", "It is as recent as the last sync. You can start a sync yourself, and a schedule can be set up."),
      f("Can we see more than one company?", "Yes. You can view all your Tally companies together or choose one."),
    ],
  },
  hr: {
    headline: "Run HR from one employee record",
    lead: "Keep employee details, reporting lines, attendance, leave and letters together. Payroll and approvals then use the same record.",
    money: [
      p("Less time on paperwork", "Prepare offer, appointment and experience letters from saved details, not from an old Word file."),
      p("Cleaner payroll input", "Muster, leave and offs are settled before payroll starts, so fewer salaries need correcting later."),
      p("Clear responsibility", "Every person has a manager in the system, so approvals do not stall because nobody knows who decides."),
    ],
    changes: [
      c("Employee details sit in several files", "One record per employee"),
      c("Letters are copied and edited by hand", "Letters are drafted, approved and issued"),
      c("Muster is rebuilt at month end", "Muster builds from attendance and leave"),
    ],
    steps: [
      p("Make the offer", "Draft the letter with salary details, send it for approval and issue it."),
      p("Add the employee", "Record department, location, shift, manager and joining date."),
      p("Track the month", "Attendance and approved leave flow into the muster roll."),
      p("Pass it to payroll", "Payroll picks up the same attendance for the salary run."),
    ],
    features: [
      p("Employee list", "Search and filter by department, designation, location or shift."),
      p("Organization chart", "See the reporting structure as a chart or a list."),
      p("Muster roll", "Monthly attendance with offs, leave and loss of pay."),
      p("Leave control", "Policies, balances, approvals, comp-off and holidays."),
      p("Letters", "Offer, appointment and experience letters with approval."),
      p("Attendance import", "Bring in attendance from a file, with approval before it is saved."),
    ],
    roles: [
      r("HR executive", "One place for records, leave and letters."),
      r("Manager", "The team's leave and attendance."),
      r("Payroll", "Attendance that is ready to use."),
    ],
    works: [w("payroll", "Turn attendance into salary"), w("employee", "Give staff their own login"), w("eam", "Collect assets when someone leaves")],
    faqs: [
      f("Can we import current employees?", "Yes. Employee lists can be imported, so you do not enter each person by hand."),
      f("Can managers see salaries?", "Only people with permission can see salary details."),
      f("We use Zoho People for attendance. Can we keep it?", "Yes. Nexsyst can sync employees, attendance and leave from Zoho People."),
    ],
  },
  employee: {
    headline: "Let people do their own HR requests",
    lead: "Employees check attendance, apply for leave, open payslips and raise requests from one login. HR stops answering the same questions.",
    money: [
      p("Give HR its time back", "Balance checks, payslip copies and leave forms no longer need an HR reply."),
      p("Shorter waits", "Requests go straight to the reporting manager and show their status."),
      p("Fewer salary disputes", "People see their attendance and leave during the month, not after the salary is paid."),
    ],
    changes: [
      c("Employees call HR for their leave balance", "They see it on their own page"),
      c("Leave forms go missing", "Each request has a status and an approver"),
      c("HR emails payslips one by one", "Employees download their own"),
    ],
    steps: [
      p("Log in", "Each person sees only their own details, and managers also see their team."),
      p("Raise a request", "Leave, advance, gate pass, asset or attendance correction."),
      p("Get a decision", "The manager approves or rejects it, and the employee can follow the status."),
      p("Use the result", "Approved leave reaches the muster and payroll."),
    ],
    features: [
      p("Attendance", "Check in and out, with location limits if you want them."),
      p("Leave", "Balances, applications, comp-off and the holiday calendar."),
      p("Pay details", "CTC statement and payslips, grouped by financial year."),
      p("Advances and loans", "Apply and follow the approval."),
      p("My assets", "See and confirm the laptop or tools issued to you."),
      p("My work", "Assigned activities and work order tasks."),
    ],
    roles: [
      r("Employee", "Answers without waiting for HR."),
      r("Manager", "All team requests in one queue."),
      r("HR", "Fewer calls and forms."),
    ],
    works: [w("hr", "Keep the main record"), w("payroll", "Publish payslips"), w("gatepass", "Invite a visitor")],
    faqs: [
      f("Can employees use it on a phone?", "Yes. It opens in the phone browser with the same login."),
      f("Can an employee see a colleague's salary?", "No. Each employee sees only their own pay details."),
      f("Who approves leave?", "The reporting manager, and HR where your policy needs it."),
    ],
  },
  payroll: {
    headline: "Close payroll from attendance, not from memory",
    lead: "Calculate salary from payable days, apply PF, ESI, PT and TDS, review the register and release payslips.",
    money: [
      p("Pay the right amount", "Salary follows approved pay and payable days. Loss of pay, arrears and advance recovery are part of the same run."),
      p("Catch errors before payment", "The register is reviewed and approved before it is locked. Nothing is released from a draft."),
      p("Know the full cost", "See monthly payroll cost, employer contributions and statutory totals before the bank file goes out."),
    ],
    changes: [
      c("Salary is built in a new Excel file each month", "One run per month with an approval trail"),
      c("Advances are forgotten or deducted twice", "Recovery is part of the run"),
      c("Payslips are made after payment, one by one", "Payslips come from the approved run"),
    ],
    steps: [
      p("Start the month", "Open the run yourself or let it start on the 3rd."),
      p("Bring in attendance", "Import payable days from the muster and correct exceptions."),
      p("Calculate and review", "Check earnings, deductions, arrears and net pay for each person."),
      p("Approve, lock, release", "After approval the run is locked and payslips are published."),
    ],
    features: [
      p("Salary structures", "Components, CTC breakup and approval of revisions."),
      p("Statutory deductions", "PF, ESI, professional tax, labour welfare fund and TDS."),
      p("Loans and advances", "Request, approval and monthly recovery."),
      p("Full and final", "Settle an employee who is leaving."),
      p("Bank payment file", "Export salary payments, including an ICICI upload format."),
      p("Reports", "Salary register, PF, ESI, PT, TDS and Form 16."),
    ],
    roles: [
      r("Payroll executive", "One path from attendance to payslip."),
      r("Finance head", "A register to approve before money moves."),
      r("Employee", "A payslip without asking."),
    ],
    works: [w("hr", "Use the muster and leave"), w("employee", "Show payslips"), w("expense", "Keep claims apart from salary")],
    faqs: [
      f("Is it built for Indian payroll?", "Yes. PF, ESI, PT and TDS are configured for your company during setup. Your payroll or tax adviser should confirm the settings."),
      f("Can we correct a mistake after calculation?", "Yes, until the run is locked. Correct the input, calculate again and review."),
      f("Can the same month be paid twice?", "The system allows one regular run per month and will not create another."),
    ],
  },
  expense: {
    headline: "Control claims before they become costs",
    lead: "Set rates and limits, collect bills with each claim, and approve travel and site expenses against the right customer and work order.",
    money: [
      p("Limits that apply themselves", "Per-kilometre rates, daily allowance and maximum limits are set by category, so claims follow policy."),
      p("Know what a job really cost", "Claims carry the customer and work order, so site expenses are not lost in a general account."),
      p("No missed claims in Tally", "Finance can see which approved claims do not have a Tally voucher yet."),
    ],
    changes: [
      c("Paper vouchers and lost bills", "Bills are attached to the claim"),
      c("Finance checks each rate by hand", "The category sets the rate and limit"),
      c("Employees keep asking about payment", "They can see the claim's stage"),
    ],
    steps: [
      p("Set the rules", "Create categories with rates, limits and whether a receipt is needed."),
      p("Submit the claim", "The employee adds trip details, bills and the work order."),
      p("Approve in order", "Reporting manager, then department head if you need it, then finance."),
      p("Pay and record", "Mark it paid and note the Tally voucher."),
    ],
    features: [
      p("Claim form", "Several expense lines and attachments in one report."),
      p("Approval stages", "Approve, reject, send back or deduct an amount, with comments."),
      p("Category rules", "Per kilometre, actual bill or daily allowance."),
      p("Dashboard", "Claimed, paid, deducted and waiting amounts, with trends."),
      p("Email updates", "The next approver and the employee are told when a claim moves."),
      p("PDF vouchers", "Print or save a branded voucher."),
    ],
    roles: [
      r("Field employee", "Submit a claim and follow it."),
      r("Manager", "Approve with the trip and bill in view."),
      r("Finance", "One queue of claims ready to pay."),
    ],
    works: [w("tally", "Check vouchers"), w("mfg", "Link claims to work orders"), w("employee", "Submit from the same login")],
    faqs: [
      f("Can we skip the department head stage?", "Yes. That stage is a setting, and it can also apply only above a set amount."),
      f("Can finance approve part of a claim?", "Yes. Finance can deduct an amount, and the net payable is shown."),
      f("Can an employee correct a claim?", "Yes, before the manager decides or when the claim is sent back."),
    ],
  },
  inventory: {
    headline: "Buy only what you do not already have",
    lead: "Check stock before purchase, receive goods against the order and see the value sitting on your shelves.",
    money: [
      p("Free up cash held in stock", "When you can see what is there, you order the shortfall and not the full list."),
      p("Avoid paying for short deliveries", "Received quantity is recorded against the purchase order line."),
      p("Spot slow value", "The stock report shows closing quantity and value by group, so you know where money is tied up."),
    ],
    changes: [
      c("Purchase orders material that is in the store", "Stock is checked first"),
      c("Short deliveries are found at month end", "They show on the day of receipt"),
      c("Stock value is a yearly guess", "Value by group comes from Tally stock data"),
    ],
    steps: [
      p("Ask for material", "Production sends the list for a work order."),
      p("Check the shelf", "The stockist enters the quantity available for each item."),
      p("Buy the balance", "The shortfall becomes a purchase request."),
      p("Receive it", "Stores books the goods against the purchase order."),
    ],
    features: [
      p("Item list", "Items with codes, categories and units, with Excel import."),
      p("Stock check queue", "Requests from production, waiting for an answer."),
      p("Goods receipt", "Full or partial receipt, with a printed receipt note."),
      p("Quality check", "Accept or reject received quantity."),
      p("Dispatch", "Record what left and for which customer."),
      p("Stock value", "Closing quantity and value by stock group from Tally."),
    ],
    roles: [
      r("Store keeper", "Know what to expect and what to issue."),
      r("Purchase", "Order the right quantity."),
      r("Finance", "See the money held in stock."),
    ],
    works: [w("po", "Receive against the order"), w("mfg", "Supply work orders"), w("tally", "Read stock value")],
    faqs: [
      f("Can we import our item list?", "Yes. Items can be imported from Excel."),
      f("Does stock come from Tally or Nexsyst?", "The value report reads your Tally stock. Checks for a work order are entered by your stockist in Nexsyst."),
      f("Is this module right for us?", "It depends on how you run your store. Tell us in the quotation form, and we will scope what you need."),
    ],
  },
  eam: {
    headline: "Know what you own, who has it and what it is worth",
    lead: "Track laptops, tools and equipment from purchase to disposal, with a named holder and a confirmed handover.",
    money: [
      p("Buy less by reusing more", "Check what is in stock before you approve a new laptop or tool."),
      p("Recover assets when people leave", "Clearance lists what the employee holds, and an unreturned asset blocks it."),
      p("Use warranties before they end", "The dashboard counts warranties and maintenance contracts that end soon."),
    ],
    changes: [
      c("The asset list is a file nobody updates", "Each move updates the register"),
      c("Nobody knows who has the multimeter", "Every asset shows its holder"),
      c("Warranty dates are found after a failure", "The dashboard counts what ends soon"),
    ],
    steps: [
      p("Register it", "Add assets one by one or import a CSV file."),
      p("Assign it", "Give it to an employee, who confirms receipt."),
      p("Maintain it", "Record repairs, cost and transfers."),
      p("Return or dispose", "Confirm the return, or approve the disposal."),
    ],
    features: [
      p("Asset register", "Number, category, serial number, status, holder and book value."),
      p("Requests", "Employees ask, the manager approves, IT allocates."),
      p("Transfers and returns", "Handover is complete only when it is confirmed."),
      p("Maintenance", "Type, dates, status and cost for each job."),
      p("Audits", "Check physical assets against the register."),
      p("Depreciation report", "Purchase cost, accumulated depreciation and book value."),
    ],
    roles: [
      r("IT or admin", "One register with every movement."),
      r("Employee", "A clear list of what they hold."),
      r("Finance", "Book value and disposal records."),
    ],
    works: [w("employee", "Confirm receipt online"), w("hr", "Clear assets at exit"), w("po", "Buy when stock is short")],
    faqs: [
      f("Can we load our current asset list?", "Yes. Download the CSV template, fill it in and import it. It can also assign assets to employees."),
      f("What if an employee does not return an asset?", "The asset stays linked to them, and their exit clearance is blocked until it is settled."),
      f("Does it calculate depreciation?", "Yes, by asset category. Your accountant should confirm the method you use for the books."),
    ],
  },
  gatepass: {
    headline: "Know who is on site, and who invited them",
    lead: "Approve visitors before they arrive, check them in with a QR code and keep a record of every visit.",
    money: [
      p("Less waiting at the gate", "Approved visitors are on the list, so the guard does not have to call around."),
      p("Fewer losses", "Materials carried in and out can be recorded on the pass."),
      p("Records when you need them", "Visits are easy to find for an audit, a customer check or an incident."),
    ],
    changes: [
      c("A paper register nobody can search", "Visits are searchable by name, company or pass"),
      c("Guards call staff to confirm visitors", "Approval is done before arrival"),
      c("Nobody knows who is still inside", "The dashboard shows live occupancy"),
    ],
    steps: [
      p("Request the pass", "The employee adds the visitor, date and purpose."),
      p("Approve it", "The manager approves, then security."),
      p("Check in", "The guard scans the QR code or searches for the pass number."),
      p("Check out", "The visit is closed with entry and exit times."),
    ],
    features: [
      p("Visitor requests", "Vendors, clients, contractors and candidates."),
      p("QR passes", "A code for each approved visit."),
      p("Security desk", "Expected visitors, scan, check in and check out."),
      p("Multi-day visits", "One pass for work that lasts several days."),
      p("Material record", "Items the visitor brings in or takes out."),
      p("Visit trends", "By department, visitor type, month and hour."),
    ],
    roles: [
      r("Security", "One screen for the day's visitors."),
      r("Host", "No calls from the gate."),
      r("Admin", "A full record of visits."),
    ],
    works: [w("employee", "Raise the request"), w("hr", "Use the same reporting manager"), w("po", "Expect a vendor delivery")],
    faqs: [
      f("Do visitors need an app?", "No. They show the QR code or give the pass number."),
      f("What hardware does the gate need?", "A computer, tablet or phone with a camera and a browser."),
      f("Can a contractor use one pass for a week?", "Yes. A pass can cover several days, with check-in recorded each day."),
    ],
  },
  mfg: {
    headline: "Deliver on time by seeing delays early",
    lead: "Track every work order and panel through design, procurement, manufacturing, testing and dispatch.",
    money: [
      p("Bill sooner", "Finished work is easy to spot, so it can ship and be invoiced without waiting for a status meeting."),
      p("Buy only the shortfall", "The stockist answers first. Only what is missing goes to purchase."),
      p("See late jobs before the customer does", "Planned dates and actual progress sit together, and late shipments are flagged."),
    ],
    changes: [
      c("Status is collected by walking the floor", "Every panel shows its stage"),
      c("Material shortages stop the job midway", "Stock is checked against the bill of materials early"),
      c("Sales promises dates without facts", "Sales can see planned and actual progress"),
    ],
    steps: [
      p("Receive the won order", "The CRM deal arrives with the same work order number."),
      p("Design and list material", "Add panels and upload the bill of materials."),
      p("Check stock and buy", "The stockist responds, and the shortfall goes to procurement."),
      p("Build, test, dispatch", "Update each stage until the order leaves."),
    ],
    features: [
      p("Work order list", "Status, customer, panels, progress and planned end date."),
      p("Production board", "Design, procurement, manufacturing, PLC, SCADA and HMI status by panel."),
      p("Status wall", "A calendar or board for a screen on the shop floor."),
      p("Stockist queue", "Material checks waiting for an answer."),
      p("Procurement queue", "In-stock and to-buy quantities, side by side."),
      p("Gantt view", "Planned phases for each work order."),
    ],
    roles: [
      r("Production planner", "What is late and what is blocked."),
      r("Project manager", "Progress of each panel."),
      r("Sales", "An honest date for the customer."),
    ],
    works: [w("crm", "Start from the won deal"), w("po", "Buy the shortfall"), w("aicosting", "Compare with what was quoted")],
    faqs: [
      f("Is it only for control panels?", "It is designed around panel and project work. If you make other products, tell us how you produce and we will say whether it fits."),
      f("Can the shop floor see it on a TV?", "Yes. The status wall has a full-screen mode."),
      f("Can sales see production status?", "Yes, if you give them access to the module."),
    ],
  },
  aicosting: {
    headline: "Quote faster without guessing your margin",
    lead: "Build quotations from bill of materials templates and your own price lists, with a guided chat that asks for what is missing.",
    money: [
      p("Protect your margin", "Prices come from your catalogue, and items without a price are shown before you issue the quote."),
      p("Reply while the buyer is interested", "Templates and guided questions replace a blank spreadsheet."),
      p("Reuse what worked", "Saved quotations are listed with their work order, rating and total."),
    ],
    changes: [
      c("One expert prepares every quotation", "Others can start from a template"),
      c("Old prices stay in copied sheets", "Prices come from the active catalogue"),
      c("A missing item is found after the order", "Missing prices show before issue"),
    ],
    steps: [
      p("Load your prices", "Upload a supplier price list as a PDF, or paste the lines."),
      p("Start with a work order", "The chat asks for make, rating and other choices."),
      p("Review the list", "Check each item, price and quantity."),
      p("Save and issue", "The quotation is kept with its work order."),
    ],
    features: [
      p("BOM templates", "Ready lists for direct-on-line starters that you can build on."),
      p("Price catalogue", "Versions of supplier lists, reviewed before you activate them."),
      p("Guided chat", "Questions in plain language, step by step."),
      p("Missing price check", "A count of items that still need a price."),
      p("Quotation list", "Status, make, rating, total and date."),
      p("Your decision", "A person reviews the quotation before it goes to the customer."),
    ],
    roles: [
      r("Costing engineer", "Less copying, more checking."),
      r("Sales", "A quotation sooner."),
      r("Business owner", "Prices based on current lists."),
    ],
    works: [w("crm", "Quote a live enquiry"), w("mfg", "Pass the order to production"), w("po", "Buy the quoted items")],
    faqs: [
      f("Does the AI set our prices?", "No. Prices come from the catalogue you approve. The assistant helps choose items and build the list."),
      f("What if a PDF price list cannot be read?", "Paste the lines as CSV. Clear text PDFs work best; scanned pages may not."),
      f("What can we quote with it today?", "Templates start with direct-on-line starter panels. Ask us about other products before you decide."),
    ],
  },
}
