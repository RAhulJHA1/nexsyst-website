import { Link } from "react-router-dom"
import { ContentShell, PageHero } from "../components/ContentShell"
import { SeoHead, breadcrumbJsonLd, orgJsonLd } from "../components/SeoHead"
import { appUrl } from "../data/demo"
import { brand } from "../landing/data"

const loginPage = appUrl("/login").replace("https://", "")

const ways: { id: string; title: string; steps: string[]; result?: string }[] = [
  {
    id: "invited",
    title: "Your company gave you a login",
    steps: [
      "Open the email “Your NexSyst login” and select Choose your password. The link works once, for 7 days.",
      "Type a new password twice, with at least 10 characters.",
    ],
    result: "You are signed in. Your user ID is the email address the message was sent to.",
  },
  {
    id: "daily",
    title: "Signing in every day",
    steps: [
      `Go to ${loginPage}.`,
      "Enter your user ID (your work email) and password, then select Sign in.",
      "If you have a login in more than one company, choose the company.",
    ],
  },
  {
    id: "microsoft",
    title: "Your company uses Microsoft accounts",
    steps: [`Go to ${loginPage} and select Sign in with Microsoft.`, "Choose your work account."],
    result: "You do not need a NexSyst password. Your administrator will tell you if this applies to you.",
  },
  {
    id: "forgot",
    title: "You forgot your password",
    steps: [
      "On the sign-in page, select Forgot password? and enter your work email.",
      "Open the link in the email within 1 hour and choose a new password.",
    ],
    result: "No email? Check the spam folder, then ask your administrator to reset it in User Management.",
  },
]

const adminSteps = [
  "In HR, open Employees and add the person with their work email.",
  "Open User Management, select Add user, then choose the employee and their role.",
  "NexSyst emails them a link to choose their own password. A temporary password is also shown to you once, in case the email does not arrive.",
  "When someone leaves, deactivate the login in User Management. They can no longer sign in.",
]

const faqs = [
  { q: "What is my user ID?", a: "It is the work email address your administrator used when creating your login." },
  { q: "The password link says it was already used. What now?", a: "Each link works once. Select Forgot password? on the sign-in page to get a new one." },
  { q: "I can sign in, but a module is missing.", a: "Your role does not include it. Ask your administrator for access." },
]

export function SignInHelpPage() {
  return (
    <ContentShell crumbs={[{ label: "How to sign in" }]}>
      <SeoHead
        title="How to sign in to Nexsyst | First login, password and Microsoft"
        description="How to sign in to Nexsyst for the first time, choose or reset your password, use a Microsoft account, and give logins to your team."
        path="/how-to-sign-in"
        jsonLd={[
          orgJsonLd(),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "How to sign in", path: "/how-to-sign-in" }]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHero eyebrow="Help" title="How to sign in" lead="Find your situation below. Each one takes a minute or two." />
      <div className="wrap py-12 sm:py-16">
        <a
          href={appUrl("/login")}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-[0.4rem] bg-[#0b7a55] px-5 font-semibold text-white hover:bg-[#083b2d]"
        >
          Go to the sign-in page
        </a>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ways.map((way) => (
            <section key={way.id} id={way.id} aria-labelledby={`${way.id}-title`} className="rounded-md border border-[#d3e0da] bg-white p-6">
              <h2 id={`${way.id}-title`} className="text-xl font-bold text-[#0f1c2e]">{way.title}</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                {way.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              {way.result ? <p className="mt-3 text-[#0f1c2e]">{way.result}</p> : null}
            </section>
          ))}
        </div>

        <section aria-labelledby="admin" className="mt-14 max-w-3xl">
          <h2 id="admin" className="text-2xl font-bold text-[#0f1c2e]">For administrators: giving people a login</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {adminSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <section aria-labelledby="questions" className="mt-14 max-w-3xl">
          <h2 id="questions" className="text-2xl font-bold text-[#0f1c2e]">Common questions</h2>
          <dl className="mt-3">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-[#d3e0da] py-4">
                <dt className="font-semibold text-[#0f1c2e]">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10">
          Only want to look around? <Link className="font-semibold text-[#0b7a55] underline" to="/demo">Open the live demo</Link>. Still stuck? Write to{" "}
          <a className="font-semibold text-[#0b7a55] underline" href={`mailto:${brand.email}`}>{brand.email}</a>.
        </p>
      </div>
    </ContentShell>
  )
}
