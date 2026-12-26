/**
 * Film of the document flow. Nothing here runs on a clock: window.seek(seconds) draws one frame,
 * so film/render.mjs can capture it exactly. Open /film/ on the dev server to preview it.
 */
import { orderFlow, payrollFlow, type FlowDoc } from "../src/landing/flow"
import "../src/landing/paper.css"

const INTRO = 3.4
const STEP = 3.2
const orders = orderFlow.docs
const pays = payrollFlow.docs
const SUM = INTRO + orders.length * STEP
const PAY = SUM + 5
const END = PAY + 6
export const DURATION = END + 4.6

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T
const clamp = (x: number) => Math.min(1, Math.max(0, x))
/** Progress from a to b, eased in and out */
const ease = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a))
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}
const out = (t: number, a: number, b: number) => 1 - (1 - clamp((t - a) / (b - a))) ** 3
const lerp = (a: number, b: number, p: number) => a + (b - a) * p

const FOLD = `<defs><linearGradient id="ID" gradientUnits="userSpaceOnUse" x1="42" y1="62" x2="31" y2="78"><stop stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`
const markSvg = (id: string) =>
  `${FOLD.replace("ID", id)}<g class="body"><path fill="url(#${id})" d="M30 52 52 75v21L35.5 112Q30 115 30 109Z"/><path d="M32 51l6-5.5Q39.5 44 42 44h11.500q3 0 5 2.200L87 78V64h11V53.500h10.500V103L102 109.500H86.500q-2.500 0-4.300-2Z"/></g><path class="px" d="M86.500 42h11v11h-11Z"/><path class="px" d="M99 30h9.500v10H99Z"/><path class="px" d="M110 43h5v5h-5Z"/>`
$("#mark").innerHTML = markSvg("a")
$("#mark2").innerHTML = markSvg("b")

const paper = (d: FlowDoc) => `<div class="paper"><div class="paper-head"><div><p class="paper-name">${d.name}</p><p class="paper-no">${d.no}</p></div><span class="paper-date">${d.date}</span></div><dl>${d.fields
  .map(
    (f) =>
      `<div class="paper-row"><dt>${f.label}</dt><dd>${f.from ? `<mark>${f.value}</mark><span class="paper-from">from ${f.from}</span>` : `<span>${f.value}</span>`}</dd></div>`,
  )
  .join("")}</dl>${d.total ? `<div class="paper-total"><span>${d.total.label}</span><strong>${d.total.from ? `<mark>${d.total.value}</mark>` : d.total.value}</strong></div>` : ""}<span class="paper-stamp">${d.stamp}</span></div>`

const build = (docs: FlowDoc[]) =>
  docs.map((d) => {
    const el = document.createElement("div")
    el.className = "sheet"
    el.innerHTML = paper(d)
    $("#sheets").append(el)
    return {
      el,
      rows: [...el.querySelectorAll<HTMLElement>(".paper-row dd, .paper-total strong")],
      marks: [...el.querySelectorAll<HTMLElement>("mark")],
      stamp: el.querySelector<HTMLElement>(".paper-stamp")!,
    }
  })
const orderSheets = build(orders)
const paySheets = build(pays)
type Sheet = (typeof orderSheets)[number]

const W = 650
const H = 832
const GAP = 1900
/** Each paper sits higher than the last, so the thread always arrives from below the caption */
const drift = [0, -300, -620, -900, -1220, -1510, -1820, -2120]

/** Fill in the rows, sweep the violet marker, then stamp. t is seconds since the paper arrived. */
function fill(s: Sheet, t: number) {
  s.rows.forEach((r, i) => (r.style.opacity = String(out(t, i * 0.13, i * 0.13 + 0.3))))
  s.marks.forEach((m, i) => m.style.setProperty("--sweep", `${ease(t, 0.35 + i * 0.13, 0.8 + i * 0.13) * 100}%`))
  const p = clamp((t - 1.15) / 0.2)
  s.stamp.style.opacity = String(p * 0.88)
  s.stamp.style.transform = `rotate(-6deg) scale(${lerp(2.1, 1, p * p)})`
}

function place(s: Sheet, cx: number, cy: number, scale: number, rot: number, opacity: number) {
  const seen = opacity > 0 && cx > -W && cx < 1920 + W
  s.el.style.display = seen ? "" : "none"
  s.el.style.opacity = String(opacity)
  s.el.style.transform = `translate(${cx}px,${cy}px) rotate(${rot}deg) scale(${scale}) translate(${-W / 2}px,${-H / 2}px)`
}

type Pt = [number, number]
/** Thread between paper centres; drawn is how many links are complete */
function thread(pts: Pt[], drawn: number, opacity: number) {
  const d = pts.slice(1).map((b, i) => {
    const a = pts[i]
    const flat = Math.abs(b[0] - a[0]) > 60
    const k = (b[0] - a[0]) * 0.5
    return flat
      ? `M${a[0]} ${a[1]}C${a[0] + k} ${a[1]} ${b[0] - k} ${b[1]} ${b[0]} ${b[1]}`
      : `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`
  })
  $("#path").innerHTML =
    opacity <= 0
      ? ""
      : `<g opacity="${opacity}">` +
        d
          .map((x, i) => {
            const p = clamp(drawn - i)
            const base = `<path d="${x}" stroke="#fff" stroke-opacity=".2" stroke-width="5"/>`
            return p <= 0
              ? base
              : `${base}<path d="${x}" stroke="#7fe0b6" stroke-width="11" pathLength="1" stroke-dasharray="${p} 2"/>`
          })
          .join("") +
        "</g>"
}

const show = (sel: string, opacity: number, y = 0) => {
  const el = $(sel)
  el.style.visibility = opacity <= 0 ? "hidden" : "visible"
  el.style.opacity = String(opacity)
  el.style.transform = `translateY(${y}px)`
}

function logo(sel: string, t: number) {
  const svg = $<SVGElement>(sel)
  const p = out(t, 0, 0.8)
  const body = svg.querySelector<SVGElement>(".body")!
  body.style.opacity = String(p)
  body.style.transform = `translateY(${(1 - p) * 12}px)`
  svg.style.overflow = "visible"
  svg.querySelectorAll<SVGElement>(".px").forEach((el, i) => {
    const q = out(t, 0.5 + i * 0.16, 1.2 + i * 0.16)
    el.style.opacity = String(q)
    el.style.transform = `translate(${(1 - q) * (26 + i * 12)}px,${(1 - q) * -(22 + i * 8)}px)`
  })
}

function seek(t: number) {
  // Intro
  const introOut = ease(t, INTRO - 0.7, INTRO + 0.1)
  show("#intro", 1 - introOut, -introOut * 80)
  logo("#mark", t - 0.2)
  const title = $("#intro .big")
  title.style.opacity = String(out(t, 0.9, 1.6))

  // Camera along the order
  const f = (t - INTRO) / STEP
  const step = Math.min(orders.length - 1, Math.max(0, Math.floor(f)))
  const within = t - INTRO - step * STEP
  const cam = step === 0 ? 0 : step - 1 + ease(within, 0, 1)
  const i0 = Math.floor(cam)
  const camY = lerp(drift[i0], drift[Math.min(7, i0 + 1)], cam - i0)
  const enter = ease(t, INTRO - 0.7, INTRO + 0.5)
  const fold = ease(t, SUM, SUM + 1.3)
  const leave = ease(t, PAY - 0.5, PAY + 0.2)
  const orderPts: Pt[] = []

  orderSheets.forEach((s, i) => {
    const wx = 1310 + (i - cam) * GAP + (1 - enter) * 1500
    const wy = 545 + (drift[i] - camY) * 0.9
    // Final board: two rows, second row runs right to left so the thread stays short
    const col = i < 4 ? i : 7 - i
    const gx = 300 + col * 440
    const gy = i < 4 ? 430 : 850
    const cx = lerp(wx, gx, fold)
    const cy = lerp(wy, gy, fold) - leave * 60
    orderPts.push([cx, cy])
    place(s, cx, cy, lerp(1.08, 0.47, fold), lerp([-1.5, 1.2, -1, 1.6][i % 4], 0, fold), t > INTRO - 0.8 ? 1 - leave : 0)
    fill(s, t - (INTRO + i * STEP + (i === 0 ? 0.2 : 0.65)))
  })
  const drawn = step === 0 ? 0 : cam
  $("#lines").style.transform = `translateY(${-(((camY * 0.3) % 60) + 60) % 60}px)`

  // Caption
  const d = orders[step]
  const on = t >= INTRO && t < SUM + 0.4
  const inAt = step === 0 ? 0.35 : 0.75
  $("#cap .lane").textContent = d.lane
  $("#cap .big").textContent = d.action
  $("#cap .no").textContent = d.no
  const capIn = out(within, inAt, inAt + 0.45)
  const capOut = step === orders.length - 1 ? ease(t, SUM - 0.05, SUM + 0.3) : ease(within, STEP - 0.25, STEP)
  show("#cap", on ? capIn * (1 - capOut) : 0, (1 - capIn) * 36)

  // Whole order
  show("#sum", out(t, SUM + 0.9, SUM + 1.5) * (1 - leave), -leave * 60)

  // Payroll
  const endIn = ease(t, END - 0.5, END + 0.2)
  show("#pay", out(t, PAY + 0.1, PAY + 0.7) * (1 - endIn), -endIn * 60)
  const payPts: Pt[] = []
  paySheets.forEach((s, i) => {
    const at = PAY + 0.3 + i * 0.95
    const p = out(t, at, at + 0.7)
    const cx = 300 + i * 440 + (1 - p) * 260
    const cy = 640 + (i % 2 ? 46 : -26) - endIn * 60
    payPts.push([cx, cy])
    place(s, cx, cy, 0.6, [-1.5, 1.2, -1, 1.6][i] * p, out(t, at, at + 0.2) * (1 - endIn))
    fill(s, t - at - 0.35)
  })

  if (t < PAY) thread(orderPts, drawn, t > INTRO - 0.7 ? 1 - leave : 0)
  else {
    // Only link papers that have arrived
    const arrived = clamp((t - PAY - 0.6) / 0.95 / 3) * 3
    const n = Math.min(4, Math.ceil(arrived) + 1)
    thread(payPts.slice(0, n), arrived, t > PAY + 0.6 ? 1 - endIn : 0)
  }

  // End card
  show("#end", ease(t, END, END + 0.5))
  logo("#mark2", t - END - 0.2)
}

Object.assign(window, { seek, DURATION })
await document.fonts.load("650 92px Archivo")
await document.fonts.ready
document.body.dataset.ready = "1"

if (new URLSearchParams(location.search).has("render")) seek(0)
else {
  const start = performance.now()
  const loop = () => {
    seek(((performance.now() - start) / 1000) % DURATION)
    requestAnimationFrame(loop)
  }
  loop()
}
