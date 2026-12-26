import { useState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { submitDemoRequest } from "../lib/demoApi"
import { erpModules } from "../data/erp"
import { brand } from "./data"

const sizes = ["Up to 25", "26 to 100", "101 to 500", "More than 500"]

/** Sends to /api/demo-request. If that fails, the visitor keeps their text and gets an email link. */
export function EnquiryForm({ moduleName }: { moduleName?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle")
  const [note, setNote] = useState("")
  const [modules, setModules] = useState<string[]>(moduleName ? [moduleName] : [])
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    employeeCount: "",
    message: "",
    website: "",
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [key]: e.target.value })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    setStatus("loading")
    setNote("")
    try {
      const res = await submitDemoRequest({
        ...form,
        jobTitle: "",
        preferredTime: "",
        productsInterested: modules,
        intent: "quote",
      })
      setNote(res.message)
      setStatus("ok")
    } catch {
      setStatus("idle")
      setNote("error")
    }
  }

  if (status === "ok") {
    return (
      <p className="form-done" role="status">
        {note}
      </p>
    )
  }

  const mailto = `mailto:${brand.email}?subject=${encodeURIComponent(
    `Quotation request: ${form.company || form.name}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nUsers: ${form.employeeCount}\nModules: ${modules.join(", ")}\n\n${form.message}`,
  )}`

  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <label>
        Your name
        <input required autoComplete="name" value={form.name} onChange={set("name")} />
      </label>
      <label>
        Work email
        <input required type="email" autoComplete="email" value={form.email} onChange={set("email")} />
      </label>
      <label>
        Company
        <input autoComplete="organization" value={form.company} onChange={set("company")} />
      </label>
      <label>
        Phone (optional)
        <input type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
      </label>
      <fieldset>
        <legend>Modules you need</legend>
        {erpModules.map((m) => (
          <label key={m.id} className="chip">
            <input
              type="checkbox"
              checked={modules.includes(m.name)}
              onChange={(e) =>
                setModules(e.target.checked ? [...modules, m.name] : modules.filter((x) => x !== m.name))
              }
            />
            <span>{m.name}</span>
          </label>
        ))}
      </fieldset>
      <label>
        Number of users
        <select value={form.employeeCount} onChange={set("employeeCount")}>
          <option value="">Not sure yet</option>
          {sizes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        Anything else (optional)
        <textarea rows={3} value={form.message} onChange={set("message")} />
      </label>
      <input
        className="sr-only"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        name="website"
        value={form.website}
        onChange={set("website")}
      />
      {note === "error" ? (
        <p className="form-error wide" role="alert">
          Your request did not go through. Try again, or <a href={mailto}>send it by email</a> with these details
          filled in.
        </p>
      ) : null}
      <button type="submit" className="btn-brand" disabled={status === "loading"}>
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Request a quotation
      </button>
    </form>
  )
}
