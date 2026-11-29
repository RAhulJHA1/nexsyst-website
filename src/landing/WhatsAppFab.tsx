import { brand } from "./data"

/** Floating contact FAB — WhatsApp when configured, otherwise mailto (Zudona pattern). */
export function WhatsAppFab() {
  const href = brand.whatsapp
    ? `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi Nexsyst team — I'd like a product walkthrough.")}`
    : `mailto:${brand.email}?subject=${encodeURIComponent("Nexsyst enquiry")}`

  const label = brand.whatsapp ? "Chat with us on WhatsApp" : `Email ${brand.email}`

  return (
    <a
      href={href}
      target={brand.whatsapp ? "_blank" : undefined}
      rel={brand.whatsapp ? "noreferrer" : undefined}
      aria-label={label}
      className="fixed bottom-20 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_40px_-12px_rgba(37,211,102,0.8)] transition hover:scale-105 hover:shadow-[0_20px_48px_-12px_rgba(37,211,102,0.9)] sm:bottom-24 sm:right-6"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden fill="currentColor">
        <path d="M16.01 3C9.39 3 4 8.38 4 14.99c0 2.1.55 4.07 1.52 5.78L4 29l8.43-1.48A11.94 11.94 0 0 0 16.01 27C22.63 27 28 21.62 28 15S22.63 3 16.01 3zm6.9 16.98c-.29.82-1.7 1.5-2.37 1.6-.61.08-1.38.12-2.23-.14-.51-.15-1.17-.38-2.02-.74-3.55-1.54-5.86-5.12-6.04-5.36-.18-.24-1.46-1.94-1.46-3.7 0-1.76.92-2.63 1.25-2.99.33-.36.72-.45.96-.45h.7c.22 0 .52-.08.81.62.29.72.99 2.48 1.08 2.66.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.38.47-.54.63-.18.18-.36.37-.15.73.21.36.93 1.53 2 2.48 1.38 1.22 2.54 1.6 2.9 1.78.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1.99 2.46 1.17.36.18.6.27.69.42.09.15.09.87-.2 1.69z" />
      </svg>
    </a>
  )
}
