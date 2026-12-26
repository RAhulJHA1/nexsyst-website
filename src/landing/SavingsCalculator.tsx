import { useState } from "react"

const start = {
  sales: 1000,
  daysSooner: 5,
  people: 6,
  hours: 4,
  rate: 200,
  spend: 600,
  avoid: 0.5,
}
const LAKH = 100000
type Key = keyof typeof start

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })

/** Plain arithmetic on the visitor's own inputs. The formulas are shown on the page; keep both in step. */
export function SavingsCalculator() {
  const [text, setText] = useState(() => Object.fromEntries(Object.entries(start).map(([k, v]) => [k, String(v)])) as Record<Key, string>)
  const num = (k: Key) => Math.max(0, Number(text[k]) || 0)

  const cash = ((num("sales") * LAKH) / 365) * num("daysSooner")
  const time = num("people") * num("hours") * num("rate") * 52
  const buying = (num("spend") * LAKH * Math.min(100, num("avoid"))) / 100

  const field = (key: Key, label: string, max?: number, step?: string) => (
    <label key={key}>
      {label}
      <input
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step ?? "any"}
        value={text[key]}
        onChange={(e) => setText({ ...text, [key]: e.target.value })}
      />
    </label>
  )

  return (
    <div className="calc">
      <div className="calc-inputs">
        <fieldset>
          <legend>Collections</legend>
          {field("sales", "Yearly sales on credit (₹ lakh)")}
          {field("daysSooner", "Days sooner you could collect", 365)}
        </fieldset>
        <fieldset>
          <legend>Repeated typing</legend>
          {field("people", "People who copy data between files")}
          {field("hours", "Hours each spends per week", 168)}
          {field("rate", "Cost per hour (₹)")}
        </fieldset>
        <fieldset>
          <legend>Purchases</legend>
          {field("spend", "Yearly purchases (₹ lakh)")}
          {field("avoid", "Share you could avoid (%)", 100)}
        </fieldset>
      </div>
      <div className="calc-result" aria-live="polite">
        <dl>
          <dt>Cash released once, from collecting sooner</dt>
          <dd data-out="cash">{inr.format(cash)}</dd>
          <dt>Staff time per year, valued at your cost</dt>
          <dd data-out="time">{inr.format(time)}</dd>
          <dt>Purchases avoided per year</dt>
          <dd data-out="buying">{inr.format(buying)}</dd>
        </dl>
        <p>
          This is arithmetic on the numbers you enter, not a promise. Cash: sales ÷ 365 × days. Time: people × hours ×
          cost × 52 weeks. Purchases: spend × share. The starting values are examples.
        </p>
      </div>
    </div>
  )
}
