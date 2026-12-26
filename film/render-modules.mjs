// Renders film/module.html to public/video/modules, one walkthrough per module and one of the full process. See README, "Re-render the films".
// Usage: node film/render-modules.mjs [moduleId ...]
import { spawn } from "node:child_process"
import { copyFile, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import puppeteer from "puppeteer-core"
import ffmpeg from "ffmpeg-static"

const base = process.env.FILM_URL ?? "http://localhost:5174"
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe"
const outDir = process.env.FILM_OUT ?? "public/video/modules"
const all = ["crm", "po", "tally", "hr", "employee", "payroll", "expense", "inventory", "eam", "gatepass", "mfg", "aicosting", "process"]
const queue = process.argv.length > 2 ? process.argv.slice(2) : all
const FPS = 25
const POSTER_AT = 10.6 // first step, zoomed in
const WORKERS = 4

const run = (args) =>
  new Promise((ok, fail) => {
    const p = spawn(ffmpeg, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" })
    p.on("close", (code) => (code ? fail(new Error(`ffmpeg exited with ${code}`)) : ok()))
  })
const bt709 = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]

async function worker() {
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true })
  const page = await browser.newPage()
  for (let id = queue.shift(); id; id = queue.shift()) {
    const dir = await mkdtemp(join(tmpdir(), "nexsyst-film-"))
    const file = (i) => join(dir, `${String(i).padStart(4, "0")}.jpg`)
    await page.goto(`${base}/film/module.html?render&id=${id}`)
    await page.waitForSelector("body[data-ready]")
    const frames = Math.round((await page.evaluate(() => window.DURATION)) * FPS)
    let last = ""
    for (let i = 0; i < frames; i++) {
      // Most frames are holds: copy the last picture when nothing has moved.
      const [key, jpeg] = await page.evaluate(
        (t, prev) => {
          const key = window.seek(t)
          return [key, key === prev ? "" : document.querySelector("canvas").toDataURL("image/jpeg", 0.95)]
        },
        i / FPS,
        last,
      )
      if (jpeg) await writeFile(file(i), Buffer.from(jpeg.slice(23), "base64"))
      else await copyFile(file(i - 1), file(i))
      last = key
    }
    await run([
      "-framerate", String(FPS), "-i", join(dir, "%04d.jpg"),
      "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", ...bt709,
      "-c:v", "libx264", "-preset", "medium", "-crf", "28", "-movflags", "+faststart",
      join(outDir, `${id}.mp4`),
    ])
    await run(["-i", file(Math.round(POSTER_AT * FPS)), "-vf", "scale=1280:-1", "-q:v", "4", join(outDir, `${id}.jpg`)])
    await rm(dir, { recursive: true })
    console.log(`${id}: ${(frames / FPS).toFixed(1)} s`)
  }
  await browser.close()
}
await Promise.all(Array.from({ length: Math.min(WORKERS, queue.length) }, worker))
