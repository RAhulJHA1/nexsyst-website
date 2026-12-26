import type { ReactNode } from "react"

export const easeOut = [0.22, 1, 0.36, 1] as const

type Props = { children: ReactNode; className?: string; delay?: number }

/**
 * Plain wrappers. They used to hide content until it scrolled into view, which left
 * sections blank when the observer did not fire. Kept so inner pages need no changes.
 */
export function Reveal({ children, className }: Props) {
  return <div className={className}>{children}</div>
}

export const Stagger = Reveal
export const StaggerItem = Reveal
