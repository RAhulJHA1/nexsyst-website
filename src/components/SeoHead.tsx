import { useEffect } from "react"
import { brand as landingBrand } from "../landing/data"

const SITE = "https://nexsyst.in"

type JsonLd = Record<string, unknown> | Record<string, unknown>[]

type SeoHeadProps = {
  title: string
  description: string
  path?: string
  /** Comma-separated keywords */
  keywords?: string
  type?: "website" | "article"
  jsonLd?: JsonLd
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement("link")
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

/** Client-side SEO head tags + optional JSON-LD for AEO/crawlers. */
export function SeoHead({
  title,
  description,
  path = "/",
  keywords = "Nexsyst, ERP software India, CRM, purchase orders, payroll, Tally sync, mid-market ERP",
  type = "website",
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const url = `${SITE}${path.startsWith("/") ? path : `/${path}`}`
    document.title = title
    upsertMeta("name", "description", description)
    upsertMeta("name", "keywords", keywords)
    upsertMeta("name", "robots", "index, follow, max-image-preview:large")
    upsertMeta("property", "og:type", type)
    upsertMeta("property", "og:site_name", landingBrand.name)
    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:url", url)
    upsertMeta("property", "og:image", `${SITE}/video/nexsyst-document-flow.jpg`)
    upsertMeta("name", "twitter:card", "summary_large_image")
    upsertMeta("name", "twitter:title", title)
    upsertMeta("name", "twitter:description", description)
    upsertLink("canonical", url)

    const scriptId = "nexsyst-jsonld"
    let script = document.getElementById(scriptId) as HTMLScriptElement | null
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script")
        script.id = scriptId
        script.type = "application/ld+json"
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) {
      script.remove()
    }

    return () => {
      // leave tags; next page SeoHead overwrites
    }
  }, [title, description, path, keywords, type, jsonLd])

  return null
}

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nexsyst",
    alternateName: ["NexSyst", "Nex Syst"],
    url: SITE,
    logo: `${SITE}/nexsyst-mark.png`,
    email: landingBrand.email,
    telephone: landingBrand.phone || undefined,
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: landingBrand.email,
      telephone: landingBrand.phone || undefined,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  }
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  }
}

export function articleJsonLd(opts: {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    author: { "@type": "Organization", name: "Nexsyst" },
    publisher: {
      "@type": "Organization",
      name: "Nexsyst",
      logo: { "@type": "ImageObject", url: `${SITE}/nexsyst-mark.png` },
    },
    mainEntityOfPage: `${SITE}${opts.path}`,
  }
}
