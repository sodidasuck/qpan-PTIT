"use strict"

import type { ReactNode } from "react"
import { Navbar } from "./Navbar"

export interface LayoutProps {
  children: ReactNode
  user?: { displayName?: string | null; email?: string | null } | null
  onLogout?: () => void
}

export function Layout({ children, user, onLogout }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} onLogout={onLogout} />
      <main className="flex-1 container py-8">{children}</main>
    </div>
  )
}
