/**
 * Scenes of the module videos (film/module.html). The captions are also shown as text on each module page.
 * `focus` is the area to zoom to: x, y, width, height in the 1440 x 810 app window.
 */
export type FilmScene = { screen: string; caption: string; focus: [number, number, number, number] }

export const moduleFilms: Record<string, FilmScene[]> = {
  crm: [
    { screen: "pipeline", caption: "See the value of deals at every stage", focus: [262, 236, 880, 64] },
    { screen: "cust", caption: "Approve new customers before you sell to them", focus: [262, 528, 1165, 40] },
    { screen: "pipeline", caption: "A won deal carries on as a work order", focus: [1043, 545, 182, 176] },
  ],
  po: [
    { screen: "po", caption: "See which order is waiting for approval", focus: [262, 676, 1165, 42] },
    { screen: "grn", caption: "Receive goods against the order", focus: [262, 372, 1165, 42] },
    { screen: "match", caption: "Catch bills that do not match the order", focus: [262, 680, 1165, 70] },
  ],
  tally: [
    { screen: "biz", caption: "Sales, purchases and cash on one page", focus: [262, 172, 1165, 216] },
    { screen: "recv", caption: "See who owes you, and how late it is", focus: [733, 146, 695, 284] },
    { screen: "party", caption: "Send a reminder by WhatsApp or email", focus: [788, 246, 420, 40] },
  ],
  hr: [
    { screen: "hr", caption: "Keep every employee in one record", focus: [262, 290, 1165, 308] },
    { screen: "org", caption: "See who reports to whom", focus: [415, 430, 850, 155] },
    { screen: "offers", caption: "Track each offer letter to acceptance", focus: [262, 238, 1165, 190] },
  ],
  employee: [
    { screen: "leave", caption: "Check your own leave balance", focus: [262, 420, 1165, 180] },
    { screen: "apply", caption: "Apply for leave without a paper form", focus: [262, 227, 665, 545] },
    { screen: "comp", caption: "Download your payslip yourself", focus: [262, 600, 1165, 195] },
  ],
  payroll: [
    { screen: "paydash", caption: "Know your monthly payroll cost", focus: [262, 138, 1165, 138] },
    { screen: "payroll", caption: "Take each month through approval", focus: [262, 262, 1165, 135] },
    { screen: "payslips", caption: "Release payslips from the approved run", focus: [262, 200, 1165, 266] },
  ],
  expense: [
    { screen: "expense", caption: "See where every claim is waiting", focus: [275, 552, 655, 140] },
    { screen: "expappr", caption: "Approve with the customer and order in view", focus: [275, 432, 1130, 175] },
    { screen: "expcat", caption: "Set rates and limits for each category", focus: [275, 440, 1130, 300] },
  ],
  inventory: [
    { screen: "indent", caption: "Check the shelf before you buy", focus: [262, 200, 1165, 170] },
    { screen: "grn", caption: "Receive against the purchase order", focus: [262, 340, 1165, 200] },
    { screen: "stock", caption: "See what your stock is worth", focus: [285, 182, 1120, 122] },
  ],
  eam: [
    { screen: "eamdash", caption: "Count your assets by status", focus: [262, 135, 1165, 256] },
    { screen: "assets", caption: "Know who holds each one and its value", focus: [262, 225, 1165, 270] },
    { screen: "assign", caption: "Ask the employee to confirm receipt", focus: [262, 352, 1165, 38] },
  ],
  gatepass: [
    { screen: "gate", caption: "Know who is inside right now", focus: [262, 174, 1165, 136] },
    { screen: "gpreq", caption: "Approve visits before people arrive", focus: [262, 286, 1165, 280] },
    { screen: "desk", caption: "Check visitors in at the gate", focus: [654, 320, 770, 290] },
  ],
  mfg: [
    { screen: "workorder", caption: "Track every work order to its due date", focus: [262, 478, 1165, 212] },
    { screen: "board", caption: "See the stage of every panel", focus: [262, 152, 1165, 340] },
    { screen: "wall", caption: "Plan deliveries on a calendar", focus: [1025, 308, 400, 112] },
  ],
  aicosting: [
    { screen: "quotation", caption: "Keep each quotation with its work order", focus: [285, 292, 1120, 146] },
    { screen: "chat", caption: "Build the quotation in a guided chat", focus: [700, 205, 565, 205] },
    { screen: "catalog", caption: "Price from your own supplier lists", focus: [300, 255, 1080, 212] },
  ],
}
