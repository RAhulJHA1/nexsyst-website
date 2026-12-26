// Builds the user guide PDFs in public/guides and the list the site shows (src/data/userGuides.ts).
// Usage: npm run guides            (all guides)
//        npm run guides -- leave   (one or more guides, by slug)
import { execFile } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { promisify } from "node:util"
import { guides } from "./content.ts"

const run = promisify(execFile)
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const outDir = join(root, "public/guides")
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe"
const WORKERS = 4

const only = process.argv.slice(2)
const unknown = only.filter((s) => !guides.some((g) => g.slug === s))
if (unknown.length) throw new Error(`No guide called ${unknown.join(", ")}`)

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
const number = (g) => String(guides.indexOf(g) + 1).padStart(2, "0")
const fileName = (g) => `${number(g)}-${g.slug}.pdf`
const url = (p) => pathToFileURL(join(root, p)).href
const css = await readFile(join(root, "guides/guide.css"), "utf8")

function screenHtml(s) {
  const [w, h] = s.size ?? [1440, 810]
  const pins = s.pins
    .map(([x, y], i) => `<span class="pin" style="left:${(x / w) * 100}%;top:${(y / h) * 100}%">${i + 1}</span>`)
    .join("")
  return `<section class="screen">
    <h2>${esc(s.title)}</h2>
    <div class="shot"><img src="${url(s.shot)}" alt="">${pins}</div>
    <ol class="legend">${s.pins.map((p) => `<li><span>${rich(p[2])}</span></li>`).join("")}</ol>
  </section>`
}

function html(g) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(g.title)} | Nexsyst user guide</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=block">
<style>${css}
@page { @bottom-left { content: "Nexsyst user guide ${number(g)}: ${g.title.replace(/"/g, "'")}"; } }</style></head><body>
<header>
  <div class="brand"><img src="${url("public/nexsyst-mark.png")}" alt=""><span>Nexsyst</span><em>User guide ${number(g)}</em></div>
  <h1>${esc(g.title)}</h1>
  <p>${esc(g.description)}</p>
  <p class="menu">Open it from <b>${esc(g.menu)}</b></p>
</header>
<section class="split">
  <div><h2>Who uses it</h2><dl>${g.who.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${rich(b)}</dd>`).join("")}</dl></div>
  <div><h2>What you can do</h2><ul>${g.tasks.map((t) => `<li>${esc(t.title)}</li>`).join("")}</ul></div>
</section>
${screenHtml(g.screens[0])}
<p class="note">The screens show sample data. Your menus depend on your role and your company's settings. More guides: nexsyst.in/resources/user-guides</p>
${g.screens.slice(1).map(screenHtml).join("")}
<section><h2 class="big">Step by step</h2>
${g.tasks
  .map(
    (t) => `<article><h3>${esc(t.title)}</h3><ol class="steps">${t.steps.map((s) => `<li><span>${rich(s)}</span></li>`).join("")}</ol>
${t.result ? `<p class="result"><b>Result:</b> ${rich(t.result)}</p>` : ""}</article>`,
  )
  .join("")}</section>
${g.statuses ? `<section class="keep"><h2>What each status means</h2><table>${g.statuses.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${rich(b)}</td></tr>`).join("")}</table></section>` : ""}
<section><h2>If something is not right</h2><dl class="help">${g.help.map(([q, a]) => `<div><dt>${rich(q)}</dt><dd>${rich(a)}</dd></div>`).join("")}</dl></section></body></html>`
}

await mkdir(outDir, { recursive: true })
const work = await mkdtemp(join(tmpdir(), "nexsyst-guides-"))
const queue = guides.filter((g) => !only.length || only.includes(g.slug))

async function worker(n) {
  for (let g = queue.shift(); g; g = queue.shift()) {
    const page = join(work, `${g.slug}.html`)
    await writeFile(page, html(g))
    await run(chrome, [
      "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files",
      `--user-data-dir=${join(work, `profile-${n}`)}`,
      "--no-pdf-header-footer", "--virtual-time-budget=10000",
      `--print-to-pdf=${join(outDir, fileName(g))}`, pathToFileURL(page).href,
    ])
    console.log(fileName(g))
  }
}
try {
  await Promise.all(Array.from({ length: Math.min(WORKERS, queue.length) }, (_, i) => worker(i)))
} finally {
  await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}

// Drop PDFs this script made earlier under a number or name that no longer exists.
const wanted = new Set(guides.map(fileName))
for (const f of await readdir(outDir)) if (/^\d\d-[a-z0-9-]+\.pdf$/.test(f) && !wanted.has(f)) await rm(join(outDir, f))

const list = []
for (const g of guides) {
  const path = join(outDir, fileName(g))
  if (!existsSync(path)) throw new Error(`${fileName(g)} is missing. Run "npm run guides" without a name.`)
  const pdf = await readFile(path)
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length
  if (!pages) throw new Error(`Could not count the pages of ${fileName(g)}`)
  list.push({
    number: number(g), slug: g.slug, category: g.category, icon: g.icon, title: g.title, description: g.description,
    keywords: g.keywords, file: `/guides/${fileName(g)}`, pages, bytes: pdf.length,
  })
}
const today = new Date().toLocaleDateString("en-CA")
await writeFile(
  join(root, "src/data/userGuides.ts"),
  `// Made by guides/build.mjs. Do not edit: change guides/content.ts and run "npm run guides".
export type UserGuide = {
  number: string
  slug: string
  category: string
  icon: string
  title: string
  description: string
  keywords: string
  file: string
  pages: number
  bytes: number
}

export const guidesUpdated = "${today}"

export const userGuides: UserGuide[] = ${JSON.stringify(list, null, 2)}
`,
)
console.log(`${list.length} guides, ${list.reduce((a, g) => a + g.pages, 0)} pages`)
