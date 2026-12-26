/**
 * One short film per module: /film/module.html?id=crm
 * Drawn on a canvas so film/render-modules.mjs can read each frame quickly.
 * window.seek(seconds) draws one frame and returns a key that changes only when the picture does.
 */
import { erpModules } from "../src/data/erp"
import { moduleFilms } from "../src/data/moduleFilms"

const id = new URLSearchParams(location.search).get("id") ?? "crm"
const mod = erpModules.find((m) => m.id === id)!
const scenes = moduleFilms[id]
const TITLE = 2
const SCENE = 4.4
const END = TITLE + scenes.length * SCENE
const DURATION = END + 1.8

const canvas = document.querySelector("canvas")!
const g = canvas.getContext("2d", { alpha: false })!
const S = 1600 / 1920 // the layout below is written for 1920 x 1080

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const ease = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a))
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}
const lerp = (a: number, b: number, p: number) => a + (b - a) * p

const load = async (src: string) => {
  const img = new Image()
  img.src = src
  await img.decode()
  return img
}
await Promise.all(["650", "550"].map((w) => document.fonts.load(`${w} 100px Archivo`)))
const wordMask = await load("/nexsyst-wordmark.png")
const word = document.createElement("canvas")
word.width = wordMask.naturalWidth
word.height = wordMask.naturalHeight
const wg = word.getContext("2d")!
wg.drawImage(wordMask, 0, 0)
wg.globalCompositeOperation = "source-in"
wg.fillStyle = "#fff"
wg.fillRect(0, 0, word.width, word.height)

const WIN = { x: 100, y: 190, w: 1720, h: 890 }
const FULL = WIN.w / 1440
const views = await Promise.all(
  scenes.map(async (s) => {
    const [x, y, w, h] = s.focus
    const k = Math.min(2.1, Math.max(FULL, Math.min(WIN.w / (w + 60), WIN.h / (h + 120))))
    // Centre the focus area, but never show anything beyond the edge of the screen.
    const tx = Math.min(0, Math.max(WIN.w - 1440 * k, WIN.w / 2 - (x + w / 2) * k))
    const ty = Math.min(0, Math.max(WIN.h - 810 * k, WIN.h / 2 - (y + h / 2) * k))
    return { ...s, img: await load(`/film/screens/${s.screen}.webp`), k, tx, ty }
  }),
)

const text = (str: string, x: number, y: number, size: number, weight: number, color: string, align: CanvasTextAlign = "left") => {
  g.font = `${weight} ${size}px Archivo`
  g.letterSpacing = `${-0.025 * size}px`
  g.fillStyle = color
  g.textAlign = align
  g.fillText(str, x, y)
}

function drawScreen(v: (typeof views)[number], s: number, alpha: number) {
  const z = ease(s, 0.7, 1.9)
  const k = lerp(FULL, v.k, z)
  g.save()
  g.globalAlpha = alpha
  g.translate(v.tx * z, v.ty * z)
  g.scale(k, k)
  g.drawImage(v.img, 0, 0, 1440, 810)
  const box = ease(s, 1.4, 1.9)
  if (box > 0) {
    const [x, y, w, h] = v.focus
    const hole = new Path2D()
    hole.rect(0, 0, 1440, 810)
    hole.roundRect(x - 4, y - 4, w + 8, h + 8, 8)
    g.globalAlpha = alpha * box
    g.fillStyle = "rgb(8 28 22 / 0.28)"
    g.fill(hole, "evenodd")
    g.strokeStyle = "#4a3fc0"
    g.lineWidth = 4
    g.beginPath()
    g.roundRect(x - 6, y - 6, w + 12, h + 12, 10)
    g.stroke()
  }
  g.restore()
}

function seek(t: number) {
  const open = ease(t, TITLE - 0.6, TITLE + 0.2)
  const close = ease(t, END - 0.1, END + 0.5)
  const i = Math.min(scenes.length - 1, Math.max(0, Math.floor((t - TITLE) / SCENE)))
  const s = t - TITLE - i * SCENE
  const titleIn = ease(t, -0.3, 0.7)
  const titleOut = 1 - clamp((t - TITLE + 0.6) / 0.35)
  const capAlpha = ease(s, 0, 0.4) * (1 - close) * (i < scenes.length - 1 ? 1 - ease(s, SCENE - 0.25, SCENE) : 1)
  const endAlpha = ease(t, END + 0.3, END + 0.8)

  g.setTransform(S, 0, 0, S, 0, 0)
  g.globalAlpha = 1
  g.fillStyle = "#0b4a38"
  g.fillRect(0, 0, 1920, 1080)
  g.fillStyle = "rgb(255 255 255 / 0.055)"
  for (let y = 58; y < 1080; y += 60) g.fillRect(0, y, 1920, 2)

  if (titleOut > 0) {
    g.globalAlpha = titleOut
    const x = 130 + lerp(-40, 0, titleIn)
    text(mod.name, x, 560, 160, 650, "#fff")
    text(mod.short, x, 650, 56, 550, "#a5dcc3")
  }
  if (capAlpha > 0) {
    g.globalAlpha = capAlpha
    text(scenes[i].caption, 100, 134, 76, 650, "#fff")
  }
  const drop = lerp(980, 0, open) + close * 980
  if (drop < 900) {
    g.save()
    g.globalAlpha = 1
    g.translate(WIN.x, WIN.y + drop)
    g.beginPath()
    g.roundRect(0, 0, WIN.w, WIN.h + 40, 18)
    g.clip()
    // The new screen fades in over the previous one, so the window is never empty.
    const fade = i > 0 ? ease(s, 0, 0.45) : 1
    if (fade < 1) drawScreen(views[i - 1], SCENE, 1)
    drawScreen(views[i], s, fade)
    g.restore()
    g.globalAlpha = open * (1 - close)
    g.fillStyle = "#0b4a38"
    g.beginPath()
    g.roundRect(1620, 1004, 184, 52, 8)
    g.fill()
    text("Sample data", 1712, 1040, 28, 550, "#d5e8df", "center")
  }
  if (endAlpha > 0) {
    g.globalAlpha = endAlpha
    g.drawImage(word, 530, 410, 860, (860 * word.height) / word.width)
    text("nexsyst.in", 960, 700, 52, 550, "#a5dcc3", "center")
  }
  g.globalAlpha = 1
  const settle = t >= TITLE && t < END - 0.1 ? Math.min(s, 1.9) : s
  return [i, settle, open, close, titleIn, titleOut, capAlpha, endAlpha].map((n) => n.toFixed(4)).join()
}

Object.assign(window, { seek, DURATION })
seek(0)
document.body.dataset.ready = "1"

if (!new URLSearchParams(location.search).has("render")) {
  const start = performance.now()
  const loop = () => {
    seek(((performance.now() - start) / 1000) % DURATION)
    requestAnimationFrame(loop)
  }
  loop()
}
