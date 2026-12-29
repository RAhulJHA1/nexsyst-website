/**
 * Text of the user guide PDFs. `npm run guides` turns this file into public/guides/*.pdf and src/data/userGuides.ts.
 * Use the exact menu and button names from the app, and wrap them in **double stars**.
 * A pin is [x, y, text]: a numbered marker in the 1440 x 810 app window, or the picture's own size if `size` is set.
 */
export type Pin = [x: number, y: number, text: string]
export type Screen = { shot: string; size?: [number, number]; title: string; pins: Pin[] }
export type Task = { title: string; steps: string[]; result?: string }
export type Guide = {
  slug: string
  category: "Getting started" | "Sales" | "Purchase & stores" | "Production" | "People & payroll" | "Finance" | "Assets & visitors"
  icon: string
  title: string
  description: string
  menu: string
  keywords: string
  who: [role: string, use: string][]
  screens: Screen[]
  tasks: Task[]
  statuses?: [name: string, meaning: string][]
  help: [question: string, answer: string][]
}

export const guides: Guide[] = [
  {
    slug: "sign-in-and-navigation",
    category: "Getting started",
    icon: "LayoutGrid",
    title: "Sign in and find your way",
    description: "Log in, open an app, change your password and find your notifications.",
    menu: "All Apps",
    keywords: "login password apps home profile notifications signature start",
    who: [
      ["Every user", "Read this guide first. The other guides assume you know how to open an app and use the menu."],
      ["Administrator", "Share it with new users along with their user ID."],
    ],
    screens: [
      {
        shot: "public/product/app/apps.webp",
        size: [1800, 900],
        title: "The All Apps page",
        pins: [
          [316, 14, "App switcher. Shows the app you are in. Select it to move to another one."],
          [890, 16, "Search box. Searches the page you are on."],
          [1608, 12, "Notifications. Approvals and updates that need your attention."],
          [1700, 12, "Your name and role."],
          [150, 128, "Side menu. The pages of the current app."],
          [785, 438, "App tiles. You see only the apps your administrator has given you."],
        ],
      },
    ],
    tasks: [
      {
        title: "Sign in for the first time",
        steps: [
          "Open the email **Your NexSyst login** and select **Choose your password**. The link works once, for 7 days.",
          "Type a new password twice, with at least 10 characters.",
        ],
        result: "You are signed in. Your user ID is the email address the message was sent to.",
      },
      {
        title: "Sign in",
        steps: [
          "Open your company's Nexsyst address in a browser.",
          "Enter your **User ID** and **Password**, then select **Sign in**.",
          "If you have a login in more than one company, choose the company.",
          "If your company uses Microsoft accounts, select **Sign in with Microsoft** instead.",
        ],
        result: "Your main app opens. For people with CRM access, that is the CRM dashboard.",
      },
      {
        title: "Move to another app",
        steps: [
          "Select the app name at the top left of the page.",
          "Choose the app you need. The side menu changes to that app's pages.",
        ],
      },
      {
        title: "Change your password",
        steps: [
          "Open **Profile & Settings** in the side menu.",
          "Go to the **Security** tab and select **Change Password**.",
          "Enter your current password, then the new one twice. Use at least 10 characters.",
        ],
        result: "Use the new password the next time you sign in.",
      },
      {
        title: "Add your signature",
        steps: [
          "Open **Profile & Settings** and stay on the **Profile** tab.",
          "Select **Upload Signature** and choose a clear picture of your signature.",
        ],
      },
    ],
    help: [
      ["I forgot my password.", "Select **Forgot password?** on the sign-in page and enter your email. The link in the email works for 1 hour. If no email arrives, ask your administrator to reset it."],
      ["An app is missing.", "Your role does not include it. Ask your administrator for access."],
      ["Something is not working.", "Open **Technical Issues** in the side menu and report it there."],
    ],
  },
  {
    slug: "sales-pipeline",
    category: "Sales",
    icon: "TrendingUp",
    title: "Leads and the sales pipeline",
    description: "Add a lead, move it through the stages and see what is likely to close.",
    menu: "CRM > Pipeline",
    keywords: "crm lead opportunity deal stage won lost forecast sales report export",
    who: [
      ["Sales executive", "Add leads and keep the stage and close date current."],
      ["Sales manager", "Review the team's leads. Managers see their own leads and their team's."],
    ],
    screens: [
      {
        shot: "film/screens/pipeline.webp",
        title: "The Sales Pipeline board",
        pins: [
          [985, 84, "**New lead** opens the form for a new enquiry."],
          [1091, 84, "**Import** brings in leads from a file."],
          [273, 160, "Search by lead, title, company or contact."],
          [486, 182, "Period buttons. Choose this month, last month or the financial year."],
          [335, 236, "Stage totals. The number of leads and their value at each stage."],
          [353, 372, "Lead card. Shows value, win probability, close date and owner."],
        ],
      },
    ],
    tasks: [
      {
        title: "Add a lead",
        steps: [
          "Select **New lead**.",
          "Fill in **Customer**, **Opportunity type** and **Description**. These are required.",
          "Add the **Value**, **Win probability (%)**, **Close date**, **Owner** and **Source**.",
          "Select **Save**.",
        ],
        result: "The lead appears as a card in its stage column.",
      },
      {
        title: "Move a lead to the next stage",
        steps: [
          "Find the card on the board.",
          "Drag it to the new column, for example from **Lead** to **Qualified**.",
        ],
        result: "The totals at the top of both columns change.",
      },
      {
        title: "Record a won order",
        steps: [
          "Open the lead by double-clicking its card, then edit it.",
          "Set the status to won and fill in **PO date**, **Client PO No.** and **PO value**.",
          "Add the **Delivery date** if the customer has given one, then select **Save**.",
        ],
        result: "Manufacturing work appears in the Manufacturing app under the same work order number.",
      },
      {
        title: "Get a list for the sales review",
        steps: [
          "Open **Lead Report** in the side menu.",
          "Choose the period, owner and stages. Use **More filters** for a date range.",
          "Select **Columns** to choose what to show, then **Export CSV**.",
        ],
      },
    ],
    statuses: [
      ["Lead", "A new enquiry that nobody has checked yet."],
      ["Qualified", "The need, budget and contact are confirmed."],
      ["Proposal", "A quotation has been sent."],
      ["Negotiation", "Price or terms are being agreed."],
      ["Won", "The customer has placed the order."],
      ["Lost", "The order went elsewhere or was dropped."],
    ],
    help: [
      ["A lead is not on the board.", "Check the period buttons first. **This FY** hides older leads. Select **All leads** to see everything."],
      ["Won and lost leads are hidden.", "Select **Show Won / Lost**. **Open only** hides them."],
      ["I cannot see a colleague's lead.", "You see your own leads and those of people who report to you. Ask an administrator if you need more."],
    ],
  },
  {
    slug: "customers",
    category: "Sales",
    icon: "Users",
    title: "Customers",
    description: "Add a customer, get it approved and import a list from a file.",
    menu: "CRM > Customers",
    keywords: "crm customer company contact gst pan approve import csv",
    who: [
      ["Sales executive", "Add customers before raising a lead for them."],
      ["Reporting manager", "Approve new customers first."],
      ["Administrator", "Give the final approval."],
    ],
    screens: [
      {
        shot: "film/screens/cust.webp",
        title: "The customer list",
        pins: [
          [1327, 98, "**Add Customer** opens the form."],
          [1197, 98, "**Import** loads customers from a CSV file."],
          [272, 158, "Search by company, contact, email or GST number."],
          [868, 524, "Status. This customer is waiting for the manager."],
          [1390, 342, "Row menu. View, edit, approve or reject."],
        ],
      },
    ],
    tasks: [
      {
        title: "Add a customer",
        steps: [
          "Search for the company first, so you do not add it twice.",
          "Select **Add Customer**.",
          "Fill in **Company Name**, **Contact Person Name** and **Email**. These are required.",
          "Add the phone, industry, address, **GST Number** and **PAN Number** if you have them.",
          "Save the form.",
        ],
        result: "The customer goes for approval. It becomes active after both approvals.",
      },
      {
        title: "Approve a customer",
        steps: [
          "Open the row menu of a customer that is pending.",
          "Select **View Details** and check the company, contact and GST number.",
          "Open the menu again and select **Manager Approve** or **Admin Approve**, depending on your role. Select **Reject** if the details are wrong.",
        ],
      },
      {
        title: "Import customers",
        steps: [
          "Select **Import** and choose your CSV file.",
          "Check the rows, then confirm the import.",
        ],
        result: "Each row goes through the same approval as a customer you type in.",
      },
    ],
    statuses: [
      ["Pending Manager Approval", "The reporting manager has not decided yet."],
      ["Pending admin approval", "The manager approved it. An administrator decides next."],
      ["Active", "Approved and ready to use."],
      ["Rejected", "Not approved."],
    ],
    help: [
      ["The approve option is not in the menu.", "It appears only for the person whose turn it is to approve."],
      ["How long does approval take?", "It depends on your approvers. The status shows who has to act next."],
    ],
  },
  {
    slug: "ai-costing-quotations",
    category: "Sales",
    icon: "Calculator",
    title: "Quotations with AI Costing",
    description: "Answer questions in a chat, get a costed bill of materials and issue the quote.",
    menu: "AI Costing/Quotation > AI Costing Chat",
    keywords: "quote quotation costing bom dol starter motor ai chat price",
    who: [
      ["Estimator or sales engineer", "Prepare and issue quotations for a work order."],
      ["Sales manager", "Check the total and missing prices before a quote is issued."],
    ],
    screens: [
      {
        shot: "film/screens/chat.webp",
        title: "The costing chat",
        pins: [
          [992, 366, "**New costing chat** starts a quotation."],
          [350, 146, "Your earlier chats. Open one to continue it."],
          [967, 728, "Message box. Enter the work order number first, then your answers."],
          [1334, 94, "**All quotations** opens the saved list."],
        ],
      },
      {
        shot: "film/screens/quotation.webp",
        title: "Saved quotations",
        pins: [
          [353, 322, "Quote number. Select it to open the quotation."],
          [640, 284, "Status. A quotation is a draft until it is issued."],
          [1035, 284, "Missing prices. Items that have no price yet."],
          [682, 155, "**New AI chat** starts another quotation."],
        ],
      },
    ],
    tasks: [
      {
        title: "Prepare a quotation",
        steps: [
          "Open **AI Costing Chat** and select **New costing chat**.",
          "Enter the work order number.",
          "Answer the questions about make, motor rating and other choices. You can select a suggestion instead of typing.",
          "When the bill of materials is ready, open the quotation from the top of the chat.",
        ],
        result: "The quotation is saved as a draft with its own quote number.",
      },
      {
        title: "Check and issue it",
        steps: [
          "Open the quotation from **Quotations**.",
          "Go through each line: part, quantity, list price, discount and net price.",
          "Look for missing prices and settle them before you go on.",
          "Select **Download BOM CSV** if you need the list in Excel.",
          "Select **Issue quote**.",
        ],
        result: "The status changes from Draft to Issued.",
      },
    ],
    statuses: [
      ["Draft", "Still being prepared. Do not send it to the customer."],
      ["Issued", "Checked and final."],
    ],
    help: [
      ["A price is missing.", "The part is not in the active price catalog. See the Price catalog guide."],
      ["No template is found for a DOL starter.", "Ask an administrator to select **Seed DOL templates** on the Quotations page. It is needed once."],
      ["Can I trust the AI's total?", "Prices come from your catalog, but always check quantities, ratings and discounts before you issue a quote."],
    ],
  },
  {
    slug: "price-catalog",
    category: "Sales",
    icon: "Layers",
    title: "Price catalog",
    description: "Load a supplier price list and make it the one new quotations use.",
    menu: "AI Costing/Quotation > Price Catalog",
    keywords: "price list catalog pdf csv make supplier activate costing",
    who: [["Estimator or administrator", "Load a new price list whenever a supplier revises prices."]],
    screens: [
      {
        shot: "film/screens/catalog.webp",
        title: "Upload a price list",
        pins: [
          [562, 272, "**Make**. The brand this price list belongs to."],
          [1042, 272, "**Version name**. Use one you will recognise, such as 2026 H2 list."],
          [832, 358, "**PDF file**. The supplier's price list."],
          [839, 430, "Import button. Reads the PDF into a draft."],
          [832, 600, "Paste lines here if the PDF cannot be read."],
        ],
      },
    ],
    tasks: [
      {
        title: "Load a price list from a PDF",
        steps: [
          "Choose the **Make** and enter a **Version name**.",
          "Choose the **PDF file**. A PDF with selectable text works best.",
          "Select **Import PDF → draft catalog**.",
          "Compare several lines of the draft with the PDF, including the first and last pages.",
          "Select **Activate & reindex** on the draft.",
        ],
        result: "New quotations use this version.",
      },
      {
        title: "Load prices by pasting them",
        steps: [
          "Choose the **Make**.",
          "Paste one part on each line: part number, list price, then model number and description if you have them. Separate them with commas.",
          "Select **Save CSV draft version**, check it, then activate it.",
        ],
      },
    ],
    help: [
      ["The PDF import finds no lines.", "The PDF is probably a scan. Paste the lines instead."],
      ["The new prices are not used.", "A draft has no effect until you select **Activate & reindex**."],
    ],
  },
  {
    slug: "purchase-orders",
    category: "Purchase & stores",
    icon: "ShoppingCart",
    title: "Purchase orders",
    description: "Raise an order, send it for approval, download the PDF and amend it later.",
    menu: "PO > Purchase Orders",
    keywords: "po purchase order vendor approve hod rm amend pdf excel submit",
    who: [
      ["Purchase executive", "Create, submit and follow orders."],
      ["Reporting manager and HOD", "Approve or reject orders assigned to them."],
      ["Purchase admin", "Give the final approval where it is needed."],
    ],
    screens: [
      {
        shot: "film/screens/po.webp",
        title: "The purchase order list",
        pins: [
          [1300, 98, "**Create Purchase Order** opens the form."],
          [277, 160, "Search by PO number, vendor, indent or work order. Press Enter to search."],
          [1330, 200, "Switch between only your orders and all orders."],
          [945, 505, "Status. Shows the stage each order has reached."],
          [1332, 672, "**Approve** appears on orders that are waiting for you."],
          [1395, 520, "Row menu. Preview, amend, email, attachments and more."],
        ],
      },
    ],
    tasks: [
      {
        title: "Create an order",
        steps: [
          "Select **Create Purchase Order**.",
          "In **PO Header**, choose the company, supplier and terms. Select **Continue to Line Items**.",
          "Add each item with **Cat No**, **Description**, **UOM**, **Qty**, **List Price** and **Disc %**, then select **Add**. For a long list, fill in the **Template** and use **Upload from Excel**.",
          "Select **Continue to Remarks** and fill in the delivery details.",
          "Check the **Reporting Manager (RM)** and choose the **HOD Approver**.",
          "Select **Submit for Approval**, or **Save PO** to keep a draft.",
        ],
        result: "The first approver is notified and the status changes to an approval stage.",
      },
      {
        title: "Approve or reject an order",
        steps: [
          "Find the order and select **Approve**.",
          "Check the vendor, amount and description.",
          "Choose **Approve** or **Reject** as the action, add a comment and confirm.",
        ],
        result: "After the last approval the status is PO Issued.",
      },
      {
        title: "Change an issued order",
        steps: [
          "Open the row menu and select **Amend PO**, then confirm.",
          "Make the changes and submit the order for approval again.",
          "Use **Versions / Download** to see earlier versions.",
        ],
      },
      {
        title: "Send the order to the vendor",
        steps: [
          "Open the row menu and select **Preview PDF** to check it.",
          "Select **Send Email**, or download the PDF and send it yourself.",
        ],
      },
    ],
    statuses: [
      ["PO Draft", "Saved but not submitted."],
      ["RM Approval", "Waiting for the reporting manager. This stage may be skipped."],
      ["HOD Approval", "Waiting for the department head."],
      ["PO Issued", "Approved. It can go to the vendor."],
      ["PO In Transit", "The vendor has sent the goods."],
      ["Partially Received", "Some goods have arrived."],
      ["PO Received", "Everything has arrived."],
    ],
    help: [
      ["I cannot submit the order.", "Choose an HOD approver first. An order cannot be submitted without one."],
      ["I cannot approve an order.", "Only the approver assigned to that stage can decide."],
      ["I cannot edit an order.", "Only drafts can be edited. Use **Revert to Draft** or **Amend PO** if the menu offers it."],
    ],
  },
  {
    slug: "receive-goods-and-returns",
    category: "Purchase & stores",
    icon: "PackageCheck",
    title: "Receive goods and returns",
    description: "Book a delivery against its order, record problems and send items back.",
    menu: "PO > Receive Goods",
    keywords: "grn gtn goods receipt store delivery partial reject return vendor qr scan",
    who: [
      ["Store keeper", "Record what arrives and what goes back."],
      ["Purchase executive", "See which deliveries are late or short."],
      ["Accounts", "Check that goods arrived before paying the bill."],
    ],
    screens: [
      {
        shot: "film/screens/grn.webp",
        title: "The Receive Goods page",
        pins: [
          [319, 142, "**Scan QR** opens the order from the code printed on it."],
          [319, 204, "**Pending receipt**. Orders you still expect goods for."],
          [475, 204, "**Fully received — Print GTN**. Finished orders and their receipt notes."],
          [900, 334, "Open lines. How many items are still to arrive."],
          [1177, 368, "**In transit**. Mark that the vendor has sent the goods."],
          [1269, 368, "**Receive**. Enter what arrived."],
        ],
      },
    ],
    tasks: [
      {
        title: "Receive a delivery",
        steps: [
          "Find the order by PO number or vendor, or select **Scan QR**.",
          "Count the goods, then select **Receive**.",
          "For each item, enter the good quantity in **Accept now**.",
          "If something is wrong, enter it in **Reject now** and choose a reason, such as **Quality issue**.",
          "Set the **Received date**. Add the **Delivery note #** and attach the vendor's invoice if you have them.",
          "Save the receipt.",
        ],
        result: "The order becomes PO Received, or Partially Received if something is still due.",
      },
      {
        title: "Print the receipt note",
        steps: [
          "Open the **Fully received — Print GTN** tab.",
          "Find the order and select **Print GTN**. **Summary** prints all receipts for that order.",
        ],
      },
      {
        title: "Send items back to the vendor",
        steps: [
          "Open **Return to Vendor** in the side menu.",
          "Find the rejected items and select **Create return**.",
          "Select **Dispatch**, enter the **Courier name** and **Tracking reference**, then **Mark dispatched**.",
          "When the vendor sends the credit note, select **Complete** and enter the **Vendor credit note #**.",
        ],
      },
    ],
    statuses: [
      ["PO Issued", "Ordered. Nothing has arrived."],
      ["PO In Transit", "On the way."],
      ["Partially Received", "Some items are still to come. The order stays on your list."],
      ["PO Received", "Complete. The receipt note can be printed."],
    ],
    help: [
      ["The order is not in the list.", "It may not be issued yet, or it may be on the fully received tab."],
      ["The app says the quantity is too high.", "You entered more than the open quantity. Check the count and tell the purchase team about the extra items."],
      ["The invoice file is refused.", "Use a PDF or a picture of 10 MB or less."],
    ],
  },
  {
    slug: "stock-check-and-purchase-request",
    category: "Purchase & stores",
    icon: "ClipboardCheck",
    title: "Stock check and purchase request",
    description: "Answer a stock check for a work order and buy only what is missing.",
    menu: "Manufacturing > Stockist queue",
    keywords: "stockist queue bom shortage pr purchase request procurement material",
    who: [
      ["Project or production team", "Send the bill of materials for a stock check."],
      ["Stockist", "Enter what is on the shelf."],
      ["Purchase executive", "Turn the shortfall into orders."],
    ],
    screens: [
      {
        shot: "film/screens/indent.webp",
        title: "The Stockist queue",
        pins: [
          [372, 256, "Work order that needs the material."],
          [900, 232, "Items. How many lines and panels to check."],
          [1080, 232, "When the request was sent. Start with the oldest."],
          [1341, 232, "**Open** shows the item list."],
          [218, 193, "**Procurement queue**. Work orders the stockist has answered."],
        ],
      },
    ],
    tasks: [
      {
        title: "Ask for a stock check",
        steps: [
          "Open the work order in **Manufacturing** and go to the **Stock & PR** tab.",
          "Check that the bill of materials is loaded and correct.",
          "Select **Send to stockist**.",
        ],
        result: "The work order appears in the Stockist queue.",
      },
      {
        title: "Answer a stock check",
        steps: [
          "Open **Stockist queue** and select **Open** on the work order.",
          "Enter the quantity on the shelf in **Stock qty** for each item. Enter 0 if there is none.",
          "For a long list, download the Excel file, fill it in and use **Upload stock Excel**.",
          "Select **Save stockist response**.",
        ],
        result: "The work order moves to the Procurement queue.",
      },
      {
        title: "Raise the purchase request",
        steps: [
          "Open **Procurement queue** and compare **In stock** with **Need PR**.",
          "Select **Open** and check the **To buy** quantities.",
          "Select **Raise PR for missing items**.",
        ],
        result: "The purchase team finds the request in **PO > Purchase Requests**.",
      },
    ],
    help: [
      ["A work order is not in the queue.", "Production has not sent it, or it has already been answered. Look in the Procurement queue."],
      ["Does this change our Tally stock?", "No. It records what the stockist found for this work order. Tally keeps its own stock."],
    ],
  },
  {
    slug: "po-and-tally-report",
    category: "Purchase & stores",
    icon: "Scale",
    title: "PO and Tally report",
    description: "Compare each order with the purchase bill in Tally and find the differences.",
    menu: "PO > PO Report",
    keywords: "match tally purchase bill over billing less billing difference reconciliation",
    who: [
      ["Accounts", "Check bills against orders before payment."],
      ["Purchase manager", "Follow up over-billing with the vendor."],
    ],
    screens: [
      {
        shot: "film/screens/match.webp",
        title: "The PO Report",
        pins: [
          [405, 220, "Totals for the period: ordered, billed and the difference."],
          [440, 425, "Search by PO, vendor, work order or item."],
          [1260, 425, "**Match status**. Show only the rows you need to act on."],
          [1146, 700, "Difference. Over billing means Tally is higher than the order."],
          [1357, 62, "**Export Excel** saves the filtered rows."],
        ],
      },
    ],
    tasks: [
      {
        title: "Find bills that do not match",
        steps: [
          "Choose the **Financial year / period**.",
          "Set **Match status** to **Over billing**.",
          "Compare **Amount** with **Tally Purchase Amount** on each row.",
          "Repeat with **Less billing** and **No Tally match**.",
        ],
        result: "You have a list of orders to check with the vendor or with accounts.",
      },
      {
        title: "Share the list",
        steps: ["Set the filters you need.", "Select **Export Excel**."],
      },
    ],
    statuses: [
      ["PO Close", "The Tally amount matches the order in full."],
      ["Pending", "The amounts do not match yet."],
      ["Over billing", "The bill is higher than the order."],
      ["Less billing", "The bill is lower than the order. Part of it may still be due."],
    ],
    help: [
      ["A bill entered today is missing.", "The report uses data copied from Tally. Ask for a purchase sync, then refresh the page."],
      ["An order shows no Tally match.", "Check that the purchase entry exists in Tally and carries the right order reference."],
      ["Which orders are included?", "Orders that are issued or further along. Drafts and orders waiting for approval are left out."],
    ],
  },
  {
    slug: "work-orders",
    category: "Production",
    icon: "Factory",
    title: "Work orders and panels",
    description: "Take a won order through design, build, testing and dispatch.",
    menu: "Manufacturing > Work Orders",
    keywords: "manufacturing production panel design bom fat qc dispatch wo gantt",
    who: [
      ["Project manager", "Add panels, assign designers and approve designs."],
      ["Production team", "Update the stage of each panel."],
      ["Sales", "Check the progress before calling the customer."],
    ],
    screens: [
      {
        shot: "film/screens/workorder.webp",
        title: "The Work Orders list",
        pins: [
          [282, 167, "Search by work order, title or customer."],
          [330, 210, "Status buttons. Show only one stage."],
          [1210, 102, "**My work orders only** hides the rest."],
          [888, 508, "Status of the whole work order."],
          [1125, 508, "Progress across all its panels."],
          [1282, 508, "Planned end date."],
        ],
      },
    ],
    tasks: [
      {
        title: "Set up a new work order",
        steps: [
          "Open **Work Orders** and select the work order number. Won CRM orders arrive here with the same number.",
          "On **Overview**, check the project name, start date and delivery date.",
          "Go to **Panels** and select **Add panel**. Use **Bulk add** for several at once.",
        ],
      },
      {
        title: "Assign and approve the design",
        steps: [
          "On the **Panels** tab, open a panel and choose a designer, then select **Assign designer**. To do several, tick them and select **Assign selected**.",
          "When the design is ready, check it and select **Approve design**, or **Reject** to send it back.",
        ],
      },
      {
        title: "Update a panel's progress",
        steps: [
          "Open the panel from the **Panels** tab.",
          "Choose the stage: **Procurement**, **Manufacturing**, **PLC**, **SCADA**, **HMI**, **Internal FAT**, **Client FAT**, **QC** or **Dispatch**.",
          "Update the status and save.",
        ],
        result: "The work order's progress and the Production Board change.",
      },
      {
        title: "Dispatch a panel",
        steps: [
          "Open the panel and go to **Dispatch**.",
          "Select **Mark ready** when it can leave.",
          "Enter the **Carrier** and select **Confirm dispatch** when it has left.",
        ],
      },
    ],
    statuses: [
      ["Design", "Drawings are being made or approved."],
      ["Under Procurement", "Material is being checked or bought."],
      ["Under Manufacturing", "The panels are being built."],
      ["Under UAT", "Testing, including tests with the customer."],
      ["Ready for Dispatch", "Finished and waiting to leave."],
      ["Dispatch", "Sent to the customer."],
    ],
    help: [
      ["A won order is not in the list.", "Check in CRM that it is marked won and is a manufacturing order."],
      ["A stage does not apply to my panel.", "It is marked N/A. You do not have to fill it in."],
      ["Where do I see the schedule?", "Open the **Gantt** tab of the work order, or **Gantt** in the side menu."],
    ],
  },
  {
    slug: "production-board-and-status-wall",
    category: "Production",
    icon: "Monitor",
    title: "Production Board and Status Wall",
    description: "See the stage of every panel and show deliveries on a shop-floor screen.",
    menu: "Manufacturing > Production Board",
    keywords: "board status wall calendar tv full screen late delivery panel stage",
    who: [
      ["Production planner", "Find what is late and what is blocked."],
      ["Shop floor", "See today's position on a large screen."],
      ["Management", "Check deliveries due this month."],
    ],
    screens: [
      {
        shot: "film/screens/board.webp",
        title: "The Production Board",
        pins: [
          [299, 140, "Work order. Select it to open the full record."],
          [420, 140, "Panel. One row for each panel."],
          [540, 140, "Stages from left to right. Read across to see how far a panel has come."],
          [884, 390, "**Not Started** next to **In Progress** shows what the panel is waiting for."],
        ],
      },
      {
        shot: "film/screens/wall.webp",
        title: "The Status Wall",
        pins: [
          [630, 12, "Switch between **Calendar** and **Board**."],
          [956, 12, "Counts of open, late, on-time and soon-due work."],
          [1282, 12, "**Full screen** hides everything else."],
          [105, 82, "**Shipment alerts** lists the late work orders."],
          [1327, 332, "A delivery on its planned date. Select it for details."],
        ],
      },
    ],
    tasks: [
      {
        title: "Run the morning review",
        steps: [
          "Open **Status Wall** and look at the late count and **Shipment alerts**.",
          "Select a late work order to see its stage.",
          "Open **Production Board** and find its panels.",
          "Agree who will clear the stage that is holding them up.",
        ],
      },
      {
        title: "Show the wall on a TV",
        steps: [
          "Open **Status Wall** in the browser on the screen.",
          "Choose **Calendar** or **Board**.",
          "Select **Full screen**. Select **Exit full screen** to leave.",
        ],
      },
    ],
    statuses: [
      ["Late", "The delivery date has passed and the order has not shipped."],
      ["On time", "The order has been dispatched."],
      ["Due ≤7d", "Due within seven days."],
      ["No date", "No delivery date. Add one on the work order."],
    ],
    help: [
      ["A work order is not on the calendar.", "It has no delivery date, or the date is in another month."],
      ["A stage is wrong.", "The board only shows status. Change it on the panel page. See the Work orders guide."],
    ],
  },
  {
    slug: "employee-records",
    category: "People & payroll",
    icon: "UserCog",
    title: "Employee records",
    description: "Add an employee, set the reporting manager and read the organization chart.",
    menu: "HR > Employees",
    keywords: "hr employee master add import reporting manager organisation organization chart",
    who: [
      ["HR executive", "Keep employee records correct and complete."],
      ["Managers and employees", "Use the organization chart to find people."],
    ],
    screens: [
      {
        shot: "film/screens/hr.webp",
        title: "The employee list",
        pins: [
          [1354, 60, "**Add employee** opens the form."],
          [1143, 60, "**Import** loads several employees from a file."],
          [495, 105, "Switch to the **Organization Chart**."],
          [583, 174, "Search, then filter by department, designation, location or shift."],
          [1350, 290, "Row actions. View, letters and edit."],
        ],
      },
      {
        shot: "film/screens/org.webp",
        title: "The Organization Chart",
        pins: [
          [1115, 156, "Show it as a **Chart** or a **List**."],
          [1330, 156, "Zoom and full screen."],
          [367, 440, "A person. Select them to see their team."],
        ],
      },
    ],
    tasks: [
      {
        title: "Add an employee",
        steps: [
          "Select **Add employee**.",
          "If they accepted an offer in Nexsyst, choose it under **From Offer / LOI**. The form is filled in for you.",
          "Enter the employee ID and name. These are required.",
          "Select **Next** and add department, designation, location, shift and reporting manager.",
          "Add the bank and statutory details that payroll needs.",
          "Select **Create employee**.",
        ],
        result: "The person appears in the list and in the organization chart.",
      },
      {
        title: "Change a reporting manager",
        steps: [
          "Open **Reporting Manager Change** in the side menu.",
          "Choose the employee and the **New reporting manager**.",
          "Select **Save manager change**.",
        ],
        result: "New leave and expense requests go to the new manager.",
      },
      {
        title: "Mark someone as inactive",
        steps: [
          "Open the employee and select **Edit**.",
          "Switch off **Active employee** and select **Save changes**.",
        ],
      },
    ],
    help: [
      ["An employee is missing from the list.", "The list shows active people first. Change the **Active** filter."],
      ["Requests go to the wrong manager.", "Correct the reporting manager. Requests that were already sent may stay with the earlier manager."],
      ["Who can see bank and identity details?", "Only people whose role allows it. Do not send them by chat or email."],
    ],
  },
  {
    slug: "offer-and-hr-letters",
    category: "People & payroll",
    icon: "FileSignature",
    title: "Offer and HR letters",
    description: "Create, approve and issue offer, appointment and experience letters.",
    menu: "HR > Offer Letters",
    keywords: "offer loi appointment experience relieving letter hr hire candidate pdf",
    who: [
      ["HR executive", "Prepare and issue letters."],
      ["Approver", "Check the salary and terms before an offer goes out."],
    ],
    screens: [
      {
        shot: "film/screens/offers.webp",
        title: "Offer letters and letters of intent",
        pins: [
          [1332, 62, "**Create offer / LOI** starts a new letter."],
          [803, 153, "Search and filter by type, status and location."],
          [1112, 256, "Status of each offer."],
          [1262, 262, "Actions. Preview, download, issue, hire or revise."],
        ],
      },
    ],
    tasks: [
      {
        title: "Create an offer",
        steps: [
          "Select **Create offer / LOI** and choose the type.",
          "Enter the candidate, designation, location, joining date and salary.",
          "Save it and check the preview.",
          "Select **Submit for approval**.",
        ],
      },
      {
        title: "Approve and issue it",
        steps: [
          "The approver opens the offer and selects **Approve**, or **Refer back** with a comment.",
          "After approval, HR selects **Preview & issue** and sends the letter.",
        ],
        result: "The status is Issued.",
      },
      {
        title: "Hire the candidate",
        steps: [
          "Open the offer and select **Hire as employee**.",
          "Check the details that were filled in, complete the rest and create the employee.",
        ],
      },
      {
        title: "Make an appointment or experience letter",
        steps: [
          "Open **Appointment Letters** or **Experience Letters** in the side menu.",
          "Select **Generate letter**, choose the employee and check the details.",
          "Use **Preview PDF** and **Download PDF**.",
        ],
      },
    ],
    statuses: [
      ["Draft", "Being prepared."],
      ["Pending approval", "Waiting for the approver."],
      ["Approved", "Ready to issue."],
      ["Issued", "Sent to the candidate."],
      ["Accepted", "The candidate has agreed."],
      ["Rejected", "Referred back. Correct it and submit it again under the same number."],
    ],
    help: [
      ["I need to change an issued offer.", "Select **Revise offer**. It makes a new draft with a new number, and the old one stays on record."],
      ["The download button is not active.", "The offer is still waiting for approval."],
    ],
  },
  {
    slug: "leave",
    category: "People & payroll",
    icon: "CalendarDays",
    title: "Leave",
    description: "Check your balance, apply for leave, cancel it and approve your team's requests.",
    menu: "Employee & Attendance > Leave",
    keywords: "leave apply balance holiday comp-off approve casual sick earned cancel",
    who: [
      ["Every employee", "Apply for leave and follow the request."],
      ["Reporting manager", "Approve or reject the team's leave."],
      ["HR", "Give the second approval and manage balances."],
    ],
    screens: [
      {
        shot: "film/screens/leave.webp",
        title: "The Leave home page",
        pins: [
          [1363, 60, "**Apply leave** opens the form."],
          [560, 160, "Tabs for your requests, balances, history and team."],
          [832, 275, "Requests waiting for your decision, if you are a manager."],
          [600, 470, "Your balance for each leave type."],
        ],
      },
      {
        shot: "film/screens/apply.webp",
        title: "The Apply leave form",
        pins: [
          [590, 352, "**Leave type**."],
          [427, 435, "First and last day of leave."],
          [590, 520, "Reason. Your manager reads this."],
          [590, 645, "Attachment, for example a medical certificate."],
          [1181, 320, "Balance available now."],
          [1181, 620, "Summary. Shows how the request changes your balance."],
        ],
      },
    ],
    tasks: [
      {
        title: "Apply for leave",
        steps: [
          "Select **Apply leave** and choose the **Leave type**.",
          "Choose the **From** and **To** dates. For half a day, choose **First half** or **Second half**.",
          "Check the leave summary on the right.",
          "Enter the reason, add an attachment if it is required and select **Submit leave**.",
        ],
        result: "Your reporting manager is asked to approve it. HR approves next.",
      },
      {
        title: "Cancel or extend leave",
        steps: [
          "Open **My requests** and find the leave.",
          "Select **Cancel**, choose the dates to cancel and select **Confirm cancel**. To stay longer, select **Extend** and choose the new end date.",
        ],
      },
      {
        title: "Approve your team's leave",
        steps: [
          "Open **Approvals**.",
          "Check the dates. The **Team** and **Calendar** tabs show who else is away.",
          "Select **Approve** or **Reject**, then **Confirm**.",
        ],
      },
      {
        title: "Claim a comp-off",
        steps: [
          "Open **Comp-off** and choose the type.",
          "Enter the **Worked date** and the number of days, with a note.",
          "Select **Submit comp-off request**.",
        ],
      },
    ],
    statuses: [
      ["Submitted", "Waiting for your manager."],
      ["Manager approved", "Waiting for HR."],
      ["HR approved", "Final. The leave is booked."],
      ["Manager rejected or HR rejected", "Not approved. Speak to them, then apply again if needed."],
      ["Cancelled", "Withdrawn."],
    ],
    help: [
      ["My balance looks wrong.", "Leave you have booked is already taken off. Check **History**, then ask HR."],
      ["The submit button is not active.", "Choose the leave type and both dates first."],
      ["Who approves my leave?", "Your reporting manager, then HR."],
    ],
  },
  {
    slug: "my-pay-and-advances",
    category: "People & payroll",
    icon: "IndianRupee",
    title: "My payslips, CTC and advances",
    description: "Download payslips and your CTC statement, or ask for an advance or a loan.",
    menu: "Employee & Attendance > My CTC & Payslips",
    keywords: "payslip salary slip ctc annexure advance loan emi self service",
    who: [["Every employee", "See your own pay details. Nobody can see a colleague's pay from this page."]],
    screens: [
      {
        shot: "film/screens/comp.webp",
        title: "My compensation",
        pins: [
          [500, 325, "CTC statements. The current one is marked **Current**."],
          [1226, 345, "**Preview** and **Download** for the CTC statement."],
          [382, 588, "Payslips are grouped by financial year, April to March."],
          [640, 640, "Payable days. The days you were paid for."],
          [1330, 672, "**Download** saves the payslip as a PDF."],
        ],
      },
    ],
    tasks: [
      {
        title: "Download a payslip",
        steps: [
          "Open **My CTC & Payslips**.",
          "Open the financial year and find the month.",
          "Select **View** to read it, or **Download** to save the PDF.",
        ],
      },
      {
        title: "Ask for an advance or a loan",
        steps: [
          "Open **Advance & Loans** and select **New request**.",
          "Choose **Salary advance** or **Loan (EMI recovery)**.",
          "Enter the amount, the reason, when recovery starts and over how many months.",
          "Select **Submit for approval**.",
        ],
        result: "It goes to your reporting manager, HR and then a director. After approval, payroll pays it and recovers it from your salary.",
      },
    ],
    help: [
      ["This month's payslip is missing.", "It appears after payroll has been completed for the month."],
      ["My net pay is lower than usual.", "Compare the payable days and deductions with last month. Loss of pay or advance recovery is a common reason."],
      ["I think there is a mistake.", "Tell HR or payroll the month and the line you are asking about."],
    ],
  },
  {
    slug: "monthly-payroll-run",
    category: "People & payroll",
    icon: "Wallet",
    title: "Monthly payroll run",
    description: "Bring in attendance, calculate, approve and release payslips for a month.",
    menu: "Payroll > Payroll Runs",
    keywords: "payroll salary run muster calculate pf esi tds pt bank file payslip release finance",
    who: [
      ["Payroll executive", "Prepare and calculate the run."],
      ["HR", "Check it and send it to finance."],
      ["Finance", "Approve it, pay the bank file and complete the run."],
    ],
    screens: [
      {
        shot: "film/screens/paydash.webp",
        title: "The Payroll Dashboard",
        pins: [
          [675, 150, "Monthly payroll cost."],
          [967, 150, "Runs that are not finished."],
          [1273, 60, "**Fix setup** lists employees whose payroll setup is incomplete."],
          [1372, 60, "**Start run** opens the runs page."],
        ],
      },
      {
        shot: "film/screens/payroll.webp",
        title: "Payroll runs",
        pins: [
          [1078, 72, "Choose the year and month."],
          [1336, 88, "Start the run for that month."],
          [1172, 262, "Status of each run."],
          [1332, 256, "**Open** the run to work on it."],
        ],
      },
      {
        shot: "film/screens/payslips.webp",
        title: "Payslips",
        pins: [
          [1073, 148, "Choose the payroll run."],
          [1305, 148, "Search for an employee."],
          [1380, 226, "View the payslip or download the PDF."],
        ],
      },
    ],
    tasks: [
      {
        title: "Prepare for the month",
        steps: [
          "Check with HR that attendance, leave and week-offs are final for the month.",
          "Open **Payroll Dashboard** and select **Fix setup**. Complete anything that is missing.",
        ],
      },
      {
        title: "Calculate the run",
        steps: [
          "Open **Payroll Runs**, choose the month and start the run. It can also start by itself on the 3rd.",
          "Select **Open** on the run.",
          "Select **From muster** to bring in payable days, or **Import** to load them from a file.",
          "Select **Edit attendance** to correct an employee's days, then **Done editing**.",
          "Select **Calculate**.",
        ],
        result: "Earnings, deductions and net pay appear for each employee.",
      },
      {
        title: "Check the figures",
        steps: [
          "Compare the total with last month and find the reason for any large change.",
          "Check new joiners, leavers and people with loss of pay one by one.",
          "Select **Export Excel** if you want to check it in a sheet. Correct the input and select **Calculate** again if needed.",
        ],
      },
      {
        title: "Approve, pay and release",
        steps: [
          "Payroll selects **Submit to HR**.",
          "HR selects **Send to Finance**.",
          "Finance downloads **Bank .txt** or **Bank Excel** and checks the amounts. **Refer back** returns the run to HR.",
          "Finance selects **Complete payroll**. The run is now locked.",
          "Select **Release** to publish the payslips.",
        ],
        result: "Employees can open their payslips in My CTC & Payslips.",
      },
    ],
    statuses: [
      ["Preview ready", "Calculated. You can still correct it."],
      ["Pending approval", "Waiting for HR."],
      ["Pending finance approval", "Waiting for finance."],
      ["Locked", "Completed. It can no longer be changed."],
      ["Released", "Payslips are published."],
    ],
    help: [
      ["The run button is not active.", "A regular run already exists for that month. Open it from the list. Only one is allowed per month."],
      ["An employee is missing from the run.", "Check **Fix setup** and their payable days. The run page can also list people without attendance."],
      ["Are the statutory amounts right?", "They follow the settings made for your company. Ask your payroll or tax adviser to confirm those settings."],
    ],
  },
  {
    slug: "submit-an-expense-claim",
    category: "Finance",
    icon: "Receipt",
    title: "Submit an expense claim",
    description: "Add your trip, bills and work order, submit the claim and follow it to payment.",
    menu: "Expense > My Expenses",
    keywords: "expense claim travel bill receipt reimbursement conveyance daily allowance",
    who: [["Every employee who spends for work", "Claim travel, lodging and site expenses."]],
    screens: [
      {
        shot: "film/screens/expense.webp",
        title: "The Expense Dashboard",
        pins: [
          [1334, 88, "**New expense** starts a claim."],
          [424, 212, "**My Expenses** lists your claims."],
          [590, 262, "Claimed, paid and deducted amounts."],
          [596, 590, "Approval pipeline. The number of claims at each stage."],
        ],
      },
    ],
    tasks: [
      {
        title: "Create a claim",
        steps: [
          "Open **My Expenses** and select **New expense**.",
          "In **Claim header**, choose **Work Order (Won)** or **Pre-sales**, then the customer or work order.",
          "Enter the site and trip dates, and choose **Local** or **Outstation**.",
          "Select **Add line** for each expense. Choose the category and enter the details.",
          "Select **Add file** and attach the bills.",
          "Select **Submit**, or **Save draft** to finish later.",
        ],
        result: "The claim goes to your reporting manager.",
      },
      {
        title: "Correct a claim",
        steps: [
          "Open **My Expenses** and find the claim.",
          "If your manager has not decided yet, select **Rollback**.",
          "Edit it, then select **Submit** again.",
        ],
      },
    ],
    statuses: [
      ["Draft", "Not submitted. Nobody else will act on it."],
      ["Manager review", "Waiting for your reporting manager."],
      ["HOD review", "Waiting for the department head, if your company uses this stage."],
      ["Finance review", "Waiting for finance."],
      ["Approved or Complete", "Finance has approved it."],
      ["Paid", "The money has been sent. Shown if your company tracks payment here."],
      ["Rejected", "Not approved. Read the comment."],
    ],
    help: [
      ["I was paid less than I claimed.", "Look at **Deducted** and **Net** in the list. The approver's comment gives the reason."],
      ["My work order is not in the list.", "Only won work orders appear. Use **Pre-sales** for visits before the order."],
      ["Do I need a bill for every line?", "The category decides. Lodging usually needs one, while a daily allowance may not."],
    ],
  },
  {
    slug: "expense-approvals-and-rules",
    category: "Finance",
    icon: "BadgeCheck",
    title: "Expense approvals and rules",
    description: "Decide claims, deduct amounts, mark them paid and set category limits.",
    menu: "Expense > Approvals",
    keywords: "expense approve reject refer back mark paid category limit rate hod delegate",
    who: [
      ["Reporting manager and HOD", "Approve claims from their team."],
      ["Finance", "Make the final check and record payment."],
      ["Expense administrator", "Set categories, rates and stages."],
    ],
    screens: [
      {
        shot: "film/screens/expappr.webp",
        title: "Expense Approvals",
        pins: [
          [378, 368, "Choose your inbox: manager, HOD or finance."],
          [360, 280, "Claims in your queue and their total."],
          [1050, 420, "Deducted and net amounts, then status."],
          [1160, 510, "Whether a matching Tally voucher has been found."],
          [1395, 515, "**Approve**, **Reject** or **Refer back**."],
        ],
      },
      {
        shot: "film/screens/expcat.webp",
        title: "Expense Categories",
        pins: [
          [1307, 88, "**Add category** creates a new one."],
          [715, 415, "Rate or daily allowance."],
          [877, 415, "Limits. Receipt, GST and the maximum amount."],
          [1165, 455, "**Rules** and **Edit** for each category."],
        ],
      },
    ],
    tasks: [
      {
        title: "Decide a claim",
        steps: [
          "Open **Approvals** and choose your inbox.",
          "Select **View**. Check the trip, each line and the bills.",
          "Select **Approve**, **Reject**, or send it back for correction. Add a comment when you do not approve.",
        ],
        result: "The claim moves to the next stage, and the employee is told.",
      },
      {
        title: "Record the payment",
        steps: [
          "In the **Finance inbox**, find an approved claim.",
          "Select **Mark paid** and enter the **Payment reference**.",
        ],
      },
      {
        title: "Add or change a category",
        steps: [
          "Open **Categories** and select **Add category** or **Edit**.",
          "Choose the **Calculation**: **Actual bill**, **Per km**, **Daily allowance** or **Fixed**.",
          "Enter the rate or allowance and the **Maximum limit**.",
          "Switch on **Receipt required** if a bill is needed, then select **Save category**.",
        ],
      },
      {
        title: "Hand over approvals while you are away",
        steps: [
          "Ask the expense administrator to open **Settings** in the Expense app.",
          "Choose **RM delegate** or **Finance delegate**, the person and the dates, then activate it.",
        ],
      },
    ],
    help: [
      ["**Mark paid** is not shown.", "The paid stage is a setting. An administrator can switch on **Enable Paid workflow** in Settings."],
      ["What does \"Missing in Tally\" mean?", "No Tally voucher has been linked to the claim. Check that the entry exists in Tally with the claim number."],
      ["Can we skip the HOD stage?", "Yes. Switch off **Require HOD approval** in Settings."],
    ],
  },
  {
    slug: "business-dashboard-and-invoices",
    category: "Finance",
    icon: "ChartColumn",
    title: "Business Dashboard and invoices",
    description: "Read monthly sales, purchases and cash, then find and download any invoice.",
    menu: "Tally Sync > Business Dashboard",
    keywords: "tally dashboard sales invoice purchase receipt payment report pdf sync",
    who: [
      ["Business owner and managers", "See the month's figures without opening Tally."],
      ["Accounts", "Keep the data in sync and answer invoice queries."],
    ],
    screens: [
      {
        shot: "film/screens/biz.webp",
        title: "The Business Dashboard",
        pins: [
          [371, 125, "Choose one company or all of them."],
          [697, 125, "Choose the financial year."],
          [405, 172, "Totals. Select a figure to see the entries behind it."],
          [1057, 418, "Select a name to show or hide it in the chart."],
        ],
      },
      {
        shot: "public/product/app/sales-invoices.webp",
        size: [1800, 1200],
        title: "The Sales Invoice Report",
        pins: [
          [1450, 118, "**Fetch Payment Status** updates paid and unpaid status from Tally."],
          [630, 318, "Voucher type. Switch to purchases, credit notes and others."],
          [828, 445, "Payment status filter."],
          [1360, 445, "Search by party, voucher or work order."],
          [1097, 875, "**CSV** saves the figures."],
        ],
      },
    ],
    tasks: [
      {
        title: "Bring in new data from Tally",
        steps: [
          "Check that Tally is open on its computer.",
          "Open **Tally Sync** in the side menu and select **Check connection**.",
          "Select what you need, for example **Sync sales** or **Sync purchase**. Leave the page open until it finishes.",
        ],
        result: "The dashboard and reports use the new data.",
      },
      {
        title: "Find the entries behind a figure",
        steps: [
          "Open **Business Dashboard** and choose the company and year.",
          "Select the figure, for example the Sales total.",
          "Sort the list by amount or date. Open the full report from there if you need it.",
        ],
      },
      {
        title: "Download an invoice",
        steps: [
          "Open **Sales Invoice Report** and choose the period.",
          "Search by customer, invoice number or work order.",
          "Select **Preview** on the row, then **PDF** or **Print**.",
        ],
      },
    ],
    statuses: [
      ["Clear / Paid", "Nothing is due."],
      ["Partial", "Part of the amount has been received."],
      ["Overdue", "The due date has passed."],
      ["Unpaid", "Nothing has been received yet."],
      ["Not Synced", "The payment status has not been fetched from Tally."],
    ],
    help: [
      ["Today's invoice is missing.", "The page shows data up to the last sync. Run **Sync sales** and refresh."],
      ["The connection check fails.", "Tally may be closed, or its computer is off or not reachable. Open Tally with the right company and try again."],
      ["Can I edit an invoice here?", "No. Make the change in Tally, then sync."],
    ],
  },
  {
    slug: "receivables-and-payables",
    category: "Finance",
    icon: "HandCoins",
    title: "Receivables and payables",
    description: "See who owes you, send reminders and keep a record of promised dates.",
    menu: "Tally Sync > Accounts Receivable",
    keywords: "outstanding overdue ageing collection reminder whatsapp email follow-up payable vendor",
    who: [
      ["Accounts", "Follow up dues and plan payments."],
      ["Business owner", "See the total due and what is late."],
      ["Sales", "Check a customer's position before a visit."],
    ],
    screens: [
      {
        shot: "film/screens/recv.webp",
        title: "Accounts Receivable",
        pins: [
          [483, 150, "Total due, overdue and expected in seven days."],
          [1010, 170, "Ageing. Select a column to see its customers."],
          [371, 452, "Show all, only overdue, or follow-ups due today."],
          [1220, 562, "Next follow-up date."],
          [1343, 86, "**Sync from Tally** updates the bills."],
        ],
      },
      {
        shot: "film/screens/party.webp",
        title: "One customer's bills",
        pins: [
          [900, 88, "Outstanding and overdue amounts."],
          [786, 240, "Send a WhatsApp or email reminder, or copy the text."],
          [835, 296, "**Bills** lists each invoice and how late it is."],
          [970, 296, "**Follow-ups** keeps your notes and promised dates."],
        ],
      },
    ],
    tasks: [
      {
        title: "Do the weekly collection round",
        steps: [
          "Select **Sync from Tally** first, so you do not chase a paid bill.",
          "Select **Overdue** and start with the largest amount.",
          "Select the customer to see the bills.",
          "Select **WhatsApp reminder** or **Email reminder**. Read the message before you send it.",
          "Open **Follow-ups**, write a note and enter the promised date, amount and **Next follow-up**.",
          "Select **Save follow-up**.",
        ],
        result: "The customer appears under Follow-up due on that day.",
      },
      {
        title: "Plan payments to vendors",
        steps: [
          "Open **Accounts Payable** in the side menu.",
          "Look at the ageing chart and what falls due in the next seven days.",
          "Select a vendor to see the bills.",
        ],
      },
      {
        title: "Share the ageing report",
        steps: ["Select **Show ageing amounts** to see each bucket.", "Select **Export**."],
      },
    ],
    statuses: [
      ["Not due", "The due date is still ahead."],
      ["1–30 days", "Up to a month late."],
      ["31–60 and 61–90 days", "Needs a call."],
      ["90+ days", "Decide with management what to do next."],
    ],
    help: [
      ["A paid bill still shows.", "The receipt has not been entered in Tally against that bill, or the data has not been synced since."],
      ["The due date is wrong.", "It comes from the bill in Tally. Correct it there and sync again."],
    ],
  },
  {
    slug: "stock-report",
    category: "Finance",
    icon: "Boxes",
    title: "Stock report",
    description: "Check closing quantity and value by stock group, item and godown.",
    menu: "Tally Sync > Stock Report",
    keywords: "stock inventory closing value quantity group godown hsn tally",
    who: [
      ["Finance", "See how much money is held in stock."],
      ["Stores and purchase", "Check what Tally shows before buying."],
    ],
    screens: [
      {
        shot: "film/screens/stock.webp",
        title: "The Tally Stock Report",
        pins: [
          [1019, 94, "Stock as of this date."],
          [1195, 94, "**Sync from Tally** updates the figures."],
          [382, 185, "Totals for groups, items, quantity and value."],
          [750, 350, "Search by item, group or HSN, and filter by group or godown."],
          [309, 600, "Select a group to see its items."],
        ],
      },
    ],
    tasks: [
      {
        title: "Find the quantity of an item",
        steps: [
          "Enter the item name or HSN in the search box.",
          "Select the group to open it.",
          "Select the item to see the quantity and value in each godown.",
        ],
      },
      {
        title: "See where stock value is held",
        steps: [
          "Clear the filters and choose the date.",
          "Compare **Total Amount** across the groups.",
          "Open the largest groups and look for items you no longer use.",
        ],
      },
    ],
    help: [
      ["An item is missing.", "The report shows items in stock only. Change **In stock only** to **All items**."],
      ["The quantity differs from the shelf.", "The report shows what is booked in Tally. Entries may be pending there."],
    ],
  },
  {
    slug: "asset-register",
    category: "Assets & visitors",
    icon: "HardDrive",
    title: "Asset register",
    description: "Register assets, import a list and see warranties that end soon.",
    menu: "Asset Management > Asset Register",
    keywords: "eam asset laptop tool register import csv warranty depreciation maintenance",
    who: [
      ["IT or admin team", "Keep the register complete."],
      ["Finance", "Check book value and disposals."],
    ],
    screens: [
      {
        shot: "film/screens/eamdash.webp",
        title: "The Asset Management dashboard",
        pins: [
          [440, 146, "Total assets, and how many are in stock or in use."],
          [722, 310, "Warranties that end soon."],
          [1014, 310, "Requests waiting for a decision."],
          [765, 452, "Quick links to every asset page."],
        ],
      },
      {
        shot: "film/screens/assets.webp",
        title: "The Asset Register",
        pins: [
          [1341, 88, "**Register Asset** adds one asset."],
          [1188, 88, "**Import CSV** adds many. Get the file layout from **Template**."],
          [262, 258, "Asset number. Select it for the full history."],
          [985, 212, "Status."],
          [1192, 212, "Custodian. The person who holds it."],
        ],
      },
    ],
    tasks: [
      {
        title: "Register one asset",
        steps: [
          "Select **Register Asset**.",
          "Enter the **Name** and choose the **Category**.",
          "Add the **Serial Number** and **Purchase Cost**.",
          "Select **Save**.",
        ],
      },
      {
        title: "Import your current list",
        steps: [
          "Select **Template** and open the file in Excel.",
          "Fill in one row for each asset. **CategoryCode** and **Name** are required.",
          "Save it as CSV, select **Import CSV** and choose the file.",
          "Check the result and correct any rows that were refused.",
        ],
      },
      {
        title: "Check assets against the register",
        steps: [
          "Open **Audits** and schedule an audit.",
          "Compare each asset with the register and note the exceptions.",
        ],
      },
    ],
    statuses: [
      ["In Stock", "Available to assign."],
      ["Assigned", "Given to an employee who has not confirmed yet."],
      ["In Use", "Held by an employee."],
      ["In Maintenance", "Being repaired."],
      ["Disposed", "Sold, scrapped or written off."],
    ],
    help: [
      ["The import refuses a row.", "Check the category code. It must match a category that exists in Nexsyst."],
      ["Is the depreciation right for our books?", "It is calculated by category. Ask your accountant to confirm the method."],
    ],
  },
  {
    slug: "assign-and-return-assets",
    category: "Assets & visitors",
    icon: "ArrowLeftRight",
    title: "Assign and return assets",
    description: "Hand an asset to an employee, confirm receipt and take it back.",
    menu: "Asset Management > Assignments",
    keywords: "asset assign handover accept release return my assets offboarding clearance",
    who: [
      ["IT or admin team", "Assign assets and confirm returns."],
      ["Every employee", "Confirm what you receive and release what you return."],
      ["HR", "Check clearance when someone leaves."],
    ],
    screens: [
      {
        shot: "film/screens/assign.webp",
        title: "Asset Assignments",
        pins: [
          [337, 160, "**Assign to user** starts a handover."],
          [1028, 215, "Status. **Accepted** means the employee has confirmed."],
          [1060, 398, "Still waiting for the employee to confirm."],
          [176, 268, "**Returns**. Assets that employees have released."],
        ],
      },
    ],
    tasks: [
      {
        title: "Assign an asset",
        steps: [
          "Select **Assign to user**.",
          "Choose the asset and the employee, then select **Assign**.",
          "Hand over the asset and ask the employee to confirm it.",
        ],
        result: "The asset stays pending until the employee confirms.",
      },
      {
        title: "Confirm that you received an asset",
        steps: [
          "Open **Employee & Attendance > My Assets**.",
          "Check the asset name against what you were given.",
          "Select **Confirm received**.",
        ],
      },
      {
        title: "Give an asset back",
        steps: [
          "In **My Assets**, select **Release asset**.",
          "Choose the reason, note any damage and select **Submit release**.",
          "Hand the asset to the admin team.",
        ],
        result: "It stays in your name until the admin team confirms it.",
      },
      {
        title: "Confirm a return",
        steps: [
          "Open **Returns** and select **Confirm received**.",
          "Record the **Physical condition** and **Functional status**.",
          "Select **Confirm & unlink**.",
        ],
        result: "The asset goes back to stock.",
      },
    ],
    help: [
      ["I returned an asset, but it still shows in my name.", "The admin team has not confirmed it. Ask them to open **Returns**."],
      ["An asset is not in the assign list.", "Only available assets are listed. Check its status in the register."],
      ["An employee is leaving.", "Open **Offboarding**. An asset that has not been returned blocks the clearance."],
    ],
  },
  {
    slug: "visitor-gate-pass",
    category: "Assets & visitors",
    icon: "ShieldCheck",
    title: "Visitor gate pass",
    description: "Request a pass for a visitor and approve it before they arrive.",
    menu: "Gate Pass > Gate Pass Requests",
    keywords: "visitor gate pass request approve vendor client contractor qr",
    who: [
      ["Host employee", "Request the pass before the visit."],
      ["Reporting manager", "Approve the visit."],
      ["Security", "Give the final approval, which creates the QR code."],
    ],
    screens: [
      {
        shot: "film/screens/gpreq.webp",
        title: "Gate Pass Requests",
        pins: [
          [1323, 78, "**New Request** opens the form."],
          [690, 174, "Your requests, and the queues for managers and security."],
          [1165, 318, "Status of each pass."],
          [1326, 334, "**View** the details and approve."],
        ],
      },
      {
        shot: "film/screens/gate.webp",
        title: "The Visitor Dashboard",
        pins: [
          [370, 180, "Visitors expected today."],
          [686, 180, "People inside right now."],
          [979, 180, "Passes waiting for approval."],
          [540, 510, "Visits by department and by type."],
        ],
      },
    ],
    tasks: [
      {
        title: "Request a pass",
        steps: [
          "Select **New Request**. Employees can also use **Gate Pass Requests** in Employee & Attendance.",
          "On **Visit**, choose the office, the **Visitor Type**, and the **Visit From** and **Visit To** dates. Enter the purpose.",
          "On **Visitors**, enter the name, company and mobile number of each visitor.",
          "On **Compliance**, list the items the visitor is bringing.",
          "Select **Submit for Approval**, or **Save Draft** to finish later.",
        ],
        result: "Your manager is asked to approve it.",
      },
      {
        title: "Approve a pass",
        steps: [
          "Open the **Manager Queue** or the **Security Queue**.",
          "Select **View** and check the visitor, dates and purpose.",
          "The manager selects **Approve** or **Reject**. Security then selects **Security Approve & Generate QR**.",
        ],
        result: "The pass has a QR code. Share it, or the pass number, with the visitor.",
      },
    ],
    statuses: [
      ["Pending Manager", "Waiting for the host's manager."],
      ["Approved", "The visitor can come in."],
      ["Visitor Inside Office", "Checked in and not yet out."],
      ["Closed", "The visit is over."],
      ["Rejected or Cancelled", "The visit will not happen."],
    ],
    help: [
      ["The visit lasts several days.", "Set **Visit From** and **Visit To** to cover all of them. One pass is enough."],
      ["The visitor is not coming.", "Open the pass and select **Cancel Request**."],
    ],
  },
  {
    slug: "security-desk",
    category: "Assets & visitors",
    icon: "ScanLine",
    title: "Security Desk",
    description: "Check visitors in and out at the gate with a QR code or pass number.",
    menu: "Gate Pass > Security Desk",
    keywords: "security guard gate qr scan check in check out visitor badge parking",
    who: [["Security guard", "Use this page all day at the gate. A computer, tablet or phone with a camera is enough."]],
    screens: [
      {
        shot: "film/screens/desk.webp",
        title: "The Security Desk",
        pins: [
          [445, 434, "**Start Scanner** turns on the camera."],
          [360, 485, "Or enter the gate pass number and search."],
          [1040, 205, "The visitor's details appear here."],
          [860, 338, "Visitors expected today, with their status."],
          [345, 575, "People inside now."],
        ],
      },
    ],
    tasks: [
      {
        title: "Let a visitor in",
        steps: [
          "Select **Start Scanner** and hold the visitor's QR code in front of the camera. If it does not scan, enter the pass number.",
          "Compare the name on the screen with the visitor's identity card.",
          "Enter the **Badge Number** and **Parking**, if you use them.",
          "Select **Check In Visitor**.",
        ],
        result: "The visitor appears under Inside Office.",
      },
      {
        title: "Let a visitor out",
        steps: [
          "Scan the code again, or search for the pass number.",
          "Take back the badge and check any material going out.",
          "Select **Check Out & Close Pass**.",
        ],
      },
      {
        title: "At the end of the shift",
        steps: [
          "Look at **Inside Office**.",
          "Call the host of anyone who is still listed. Check out visitors who have left.",
        ],
      },
    ],
    help: [
      ["The camera does not start.", "Allow the browser to use the camera, then try again. The pass number always works."],
      ["The visitor has no pass.", "Call the host and ask them to request one. Do not check the visitor in on another person's pass."],
      ["The pass is still pending.", "Somebody has not approved it. The status shows who. Call the host."],
    ],
  },
]
