import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { appUrl, demoOrder, demoPeople, fetchDemoPassword } from "../data/demo"

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.4rem] bg-[#0b7a55] px-5 font-semibold text-white hover:bg-[#083b2d]"
const titleOf = (key: string) => demoPeople.find((p) => p.key === key)?.title

export function LiveDemoPage() {
  // undefined while checking, null when closed
  const [password, setPassword] = useState<string | null | undefined>(undefined)

  useEffect(() => {
    const abort = new AbortController()
    const timer = setTimeout(() => abort.abort(), 8000)
    void fetchDemoPassword(abort.signal).then(setPassword)
    return () => {
      clearTimeout(timer)
      abort.abort()
    }
  }, [])

  const open = !!password

  return (
    <ContentShell crumbs={[{ label: "Live demo" }]}>
      <SeoHead
        title="Nexsyst live demo | Explore a working ERP with sample data"
        description="Open a ready demo company as a director, sales, purchase, stores, HR or accounts user and follow one order from enquiry to payment."
        path="/demo"
        jsonLd={[orgJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Live demo", path: "/demo" }])]}
      />
      <PageHero
        eyebrow="Live demo"
        title="Explore a working company in Nexsyst"
        lead="Sunrise Controls is a made-up panel builder with connected sample records in every module. Choose a person and see their work, exactly as they would."
      />

      <div className="wrap py-12 sm:py-16">
        {password === null ? (
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#d3e0da] bg-[#eef4f1] p-5" role="status">
            <p className="max-w-2xl text-[#0f1c2e]">
              <strong>Self-service access is not open right now.</strong> We can take you through the same company in a short call.
            </p>
            <Link to="/contact" className={button}>
              Request a guided demo
            </Link>
          </div>
        ) : null}

        <section aria-labelledby="people">
          <h2 id="people" className="text-2xl font-bold text-[#0f1c2e]">Nine people, nine views</h2>
          <p className="mt-2 max-w-2xl">Menus and records change with the person&rsquo;s role. You can switch to another person at any time.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {demoPeople.map((person) => (
              <li key={person.key} className="flex flex-col rounded-md border border-[#d3e0da] bg-white p-5">
                <h3 className="text-lg font-bold text-[#0f1c2e]">{person.title}</h3>
                <p className="text-sm">{person.name}</p>
                <ul className="mt-3 flex-1 space-y-1.5 text-[15px]">
                  {person.inspect.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#0b7a55]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                {open ? (
                  <a href={appUrl(`/demo?as=${person.key}`)} target="_blank" rel="noreferrer" className={`${button} mt-5`}>
                    Open as {person.title}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="order" className="mt-14">
          <h2 id="order" className="text-2xl font-bold text-[#0f1c2e]">Follow one order from enquiry to payment</h2>
          <p className="mt-2 max-w-2xl">
            These records are connected in the demo. The page &ldquo;What to look at&rdquo; inside the demo links to each one.
          </p>
          <ol className="mt-6 grid gap-x-8 md:grid-cols-2">
            {demoOrder.map((item, index) => (
              <li key={item.step} className="flex gap-4 border-t border-[#d3e0da] py-4">
                <span className="w-6 shrink-0 text-lg font-bold text-[#0b7a55]">{index + 1}</span>
                <span>
                  <strong className="block text-[#0f1c2e]">{item.step}</strong>
                  <span className="block text-[15px]">{item.detail}</span>
                  <span className="mt-1 block text-sm">Seen by: {titleOf(item.who)}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {open ? (
          <section aria-labelledby="ids" className="mt-14">
            <h2 id="ids" className="text-2xl font-bold text-[#0f1c2e]">Sign in by hand</h2>
            <p className="mt-2 max-w-2xl">
              Go to{" "}
              <a className="font-semibold text-[#0b7a55] underline" href={appUrl("/login")} target="_blank" rel="noreferrer">
                {appUrl("/login").replace("https://", "")}
              </a>{" "}
              and use any of these user IDs. The password for all of them is{" "}
              <code className="rounded bg-[#eef4f1] px-2 py-0.5 font-semibold text-[#0f1c2e]">{password}</code>
            </p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {demoPeople.map((person) => (
                <li key={person.key} className="border-t border-[#d3e0da] py-2.5 text-[15px]">
                  <span className="block font-semibold text-[#0f1c2e]">{person.key}@demo.nexsyst.in</span>
                  {person.title}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="rules" className="mt-14 max-w-3xl">
          <h2 id="rules" className="text-2xl font-bold text-[#0f1c2e]">Good to know</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>You can add and change records. Everything starts fresh each night.</li>
            <li>Other visitors use the same company, so do not enter real names, numbers or documents.</li>
            <li>Emails, file uploads, AI answers and changes to sign-ins are switched off in the demo.</li>
            <li>
              For your own login, see <Link className="font-semibold text-[#0b7a55] underline" to="/how-to-sign-in">how to sign in</Link>.
            </li>
          </ul>
        </section>
      </div>
    </ContentShell>
  )
}
