/** One short film per module: /film/module.html?id=crm. window.seek(seconds) draws one frame for film/render-modules.mjs. */
import { erpModules } from "../src/data/erp"
import { moduleFilms } from "../src/data/moduleFilms"

const id = new URLSearchParams(location.search).get("id") ?? "crm"
const mod = erpModules.find((m) => m.id === id)!
const scenes = moduleFilms[id]
const TITLE = 2
const SCENE = 4.4
const END = TITLE + scenes.length * SCENE
export const DURATION = END + 1.8

const $ = (s: string) => document.querySelector<HTMLElement>(s)!
const clamp = (x: number) => Math.min(1, Math.max(0, x))
const ease = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a))
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}
const lerp = (a: number, b: number, p: number) => a + (b - a) * p

$("#title .name").textContent = mod.name
$("#title .sub").textContent = mod.short
const W = 1720
const H = 890 // visible part of the window
const FULL = W / 1440
const views = scenes.map((s) => {
  const el = document.createElement("div")
  el.className = "screen"
  const [x, y, w, h] = s.focus
  el.innerHTML = `<img src="/film/screens/${s.screen}.webp"><div class="box" style="left:${x - 6}px;top:${y - 6}px;width:${w + 12}px;height:${h + 12}px"></div>`
  $("#win").append(el)
  const k = Math.min(2.1, Math.max(FULL, Math.min(W / (w + 60), H / (h + 120))))
  // Centre the focus area, but never show anything beyond the edge of the screen.
  const tx = Math.min(0, Math.max(W - 1440 * k, W / 2 - (x + w / 2) * k))
  const ty = Math.min(0, Math.max(H - 810 * k, H / 2 - (y + h / 2) * k))
  return { el, box: el.querySelector<HTMLElement>(".box")!, k, tx, ty }
})

function seek(t: number) {
  const open = ease(t, TITLE - 0.6, TITLE + 0.2)
  const close = ease(t, END - 0.1, END + 0.5)
  $("#title").style.opacity = String(1 - clamp((t - TITLE + 0.6) / 0.35))
  $("#title").style.transform = `translateX(${lerp(-40, 0, ease(t, -0.3, 0.7))}px)`
  $("#win").style.transform = `translateY(${lerp(980, 0, open) + close * 980}px)`
  $("#sample").style.opacity = String(open * (1 - close))
  $("#end").style.opacity = String(ease(t, END + 0.3, END + 0.8))
  const i = Math.min(scenes.length - 1, Math.max(0, Math.floor((t - TITLE) / SCENE)))
  const s = t - TITLE - i * SCENE
  const cap = $("#cap")
  cap.textContent = scenes[i].caption
  cap.style.opacity = String(ease(s, 0, 0.4) * (1 - close) * (i < scenes.length - 1 ? 1 - ease(s, SCENE - 0.25, SCENE) : 1))
  views.forEach((v, n) => {
    // Each screen fades in over the previous one, so the window is never empty.
    v.el.style.opacity = String(n < i ? 1 : n > i ? 0 : n === 0 ? 1 : ease(s, 0, 0.45))
    if (n !== i) return
    const z = ease(s, 0.7, 1.9)
    v.el.style.transform = `translate(${v.tx * z}px, ${v.ty * z}px) scale(${lerp(FULL, v.k, z)})`
    v.box.style.opacity = String(ease(s, 1.4, 1.9))
  })
}

declare global {
  interface Window {
    seek: (t: number) => void
    DURATION: number
  }
}
window.seek = seek
window.DURATION = DURATION
seek(0)
Promise.all([document.fonts.load("650 100px Archivo"), ...[...document.images].map((i) => i.decode())]).then(() => {
  document.body.dataset.ready = "1"
  if (location.search.includes("render")) return
  const start = performance.now()
  const loop = () => {
    seek(((performance.now() - start) / 1000) % DURATION)
    requestAnimationFrame(loop)
  }
  loop()
})
