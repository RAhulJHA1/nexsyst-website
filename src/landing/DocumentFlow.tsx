import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { flowTracks, type FlowTrack } from "./flow"
import { Paper } from "./Paper"

function FlowMap({ track, active }: { track: FlowTrack; active: number }) {
  const n = track.docs.length
  const at = (i: number) => ({ x: i * 100 + 50, y: track.lanes.indexOf(track.docs[i].lane) * 100 + 50 })
  return (
    <svg
      className="map-lines"
      viewBox={`0 0 ${n * 100} ${track.lanes.length * 100}`}
      preserveAspectRatio="none"
      aria-hidden
    >
      {track.docs.slice(1).map((doc, i) => {
        const a = at(i)
        const b = at(i + 1)
        const d = `M${a.x} ${a.y}C${a.x + 62} ${a.y} ${b.x - 62} ${b.y} ${b.x} ${b.y}`
        return (
          <g key={doc.id}>
            <path d={d} className="map-line" />
            <path d={d} pathLength={1} className="map-line-done" data-on={i < active} />
          </g>
        )
      })}
    </svg>
  )
}

export function DocumentFlow() {
  const [track, setTrack] = useState(flowTracks[0])
  const [active, setActive] = useState(4)
  const [playing, setPlaying] = useState(false)
  const tabs = useRef<HTMLDivElement>(null)
  const doc = track.docs[active]
  const last = track.docs.length - 1

  useEffect(() => {
    if (!playing) return
    if (active === last) {
      setPlaying(false)
      return
    }
    const t = window.setTimeout(() => setActive(active + 1), 2600)
    return () => window.clearTimeout(t)
  }, [playing, active, last])

  const go = (i: number) => {
    setPlaying(false)
    setActive(Math.max(0, Math.min(last, i)))
  }

  const pickTrack = (t: FlowTrack) => {
    setPlaying(false)
    setTrack(t)
    setActive(t.id === "order" ? 4 : 2)
  }

  const togglePlay = () => {
    if (!playing && active === last) setActive(0)
    setPlaying(!playing)
  }

  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = Math.max(0, Math.min(last, next))
    go(i)
    tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[i]?.focus()
  }

  // Keep the current step visible in the sideways list on phones, without moving the page.
  useEffect(() => {
    const box = tabs.current
    const el = box?.querySelectorAll<HTMLElement>("[role=tab]")[active]
    if (!box || !el || box.scrollWidth <= box.clientWidth) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" })
  }, [active, track])

  return (
    <section id="flow" className="flow" aria-labelledby="flow-title">
      <div className="wrap">
        <div className="flow-top">
          <div>
            <h2 id="flow-title">See who holds the document</h2>
            <p>Pick any step to open its paper. Violet marks what came from an earlier document.</p>
          </div>
          <div className="flow-controls">
            <div className="seg" role="group" aria-label="Choose a flow">
              {flowTracks.map((t) => (
                <button key={t.id} type="button" aria-pressed={t.id === track.id} onClick={() => pickTrack(t)}>
                  {t.label}
                </button>
              ))}
            </div>
            <button type="button" className="flow-play" onClick={togglePlay}>
              {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
              {playing ? "Pause" : "Play the flow"}
            </button>
          </div>
        </div>

        <div
          ref={tabs}
          className="map"
          role="tablist"
          aria-label={track.label}
          onKeyDown={onKey}
          style={{ "--n": track.docs.length, "--lanes": track.lanes.length } as CSSProperties}
        >
          {track.lanes.map((lane, i) => (
            <div key={lane} className="map-lane" role="presentation" style={{ gridRow: i + 1 }}>
              {lane}
            </div>
          ))}
          <FlowMap track={track} active={active} />
          {track.docs.map((d, i) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              id={`flow-tab-${d.id}`}
              aria-selected={i === active}
              aria-controls="flow-panel"
              tabIndex={i === active ? 0 : -1}
              className="map-node"
              data-state={i < active ? "done" : i === active ? "now" : "next"}
              style={{ "--col": i + 2, "--row": track.lanes.indexOf(d.lane) + 1 } as CSSProperties}
              onClick={() => go(i)}
            >
              {d.name}
            </button>
          ))}
        </div>

        <div className="flow-detail" role="tabpanel" id="flow-panel" aria-labelledby={`flow-tab-${doc.id}`}>
          <div className="flow-text">
            <p className="flow-lane">{doc.lane}</p>
            <h3>{doc.action}</h3>
            <p>{doc.note}</p>
            <Link to={`/modules/${doc.moduleId}`}>See the {doc.module} module</Link>
            <div className="flow-step">
              <button type="button" aria-label="Previous document" disabled={active === 0} onClick={() => go(active - 1)}>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Next document" disabled={active === last} onClick={() => go(active + 1)}>
                <ArrowRight className="h-5 w-5" />
              </button>
              <span>
                {active + 1} of {track.docs.length}
              </span>
            </div>
          </div>
          <div className="flow-desk">
            <div key={doc.id} className="flow-paper">
              <Paper doc={doc} />
            </div>
          </div>
        </div>
        <p className="flow-sample">
          Sample data. Names, numbers and amounts are made up.{" "}
          <Link to="/document-flow">Read every step, with screens from the app</Link>
        </p>
      </div>
    </section>
  )
}
