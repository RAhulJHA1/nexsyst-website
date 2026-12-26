// Renders film/index.html to public/video. See README, "Re-render the film".
import { spawn } from "node:child_process"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import puppeteer from "puppeteer-core"
import ffmpeg from "ffmpeg-static"

const base = process.env.FILM_URL ?? "http://localhost:5174"
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe"
const outDir = process.env.FILM_OUT ?? "public/video"
const POSTER_AT = Number(process.env.POSTER_AT ?? 32.8)
const FPS = 30
const WORKERS = 5

const dir = await mkdtemp(join(tmpdir(), "nexsyst-film-"))
const run = (args) =>
  new Promise((ok, fail) => {
    const p = spawn(ffmpeg, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" })
    p.on("close", (code) => (code ? fail(new Error(`ffmpeg exited with ${code}`)) : ok()))
  })

async function open() {
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true })
  const page = await browser.newPage()
  await page.setViewport({ width: 1920, height: 1080 })
  await page.goto(`${base}/film/index.html?render`)
  await page.waitForSelector("body[data-ready]")
  return { browser, page }
}

const file = (i) => join(dir, `${String(i).padStart(5, "0")}.jpg`)
let total = 0
await Promise.all(
  Array.from({ length: WORKERS }, async (_, w) => {
    const { browser, page } = await open()
    const frames = Math.round((await page.evaluate(() => window.DURATION)) * FPS)
    total = frames
    for (let i = w; i < frames; i += WORKERS) {
      await page.evaluate((t) => window.seek(t), i / FPS)
      await page.screenshot({ path: file(i), type: "jpeg", quality: 94, optimizeForSpeed: true })
    }
    await browser.close()
  }),
)

const bt709 = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
await run([
  "-framerate", String(FPS), "-i", join(dir, "%05d.jpg"),
  "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", ...bt709,
  "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-movflags", "+faststart",
  join(outDir, "nexsyst-document-flow.mp4"),
])
await run(["-i", file(Math.round(POSTER_AT * FPS)), "-q:v", "4", join(outDir, "nexsyst-document-flow.jpg")])
await rm(dir, { recursive: true })
console.log(`${total} frames, ${(total / FPS).toFixed(1)} s`)
