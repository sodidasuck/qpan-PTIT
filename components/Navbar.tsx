"use client"

import Link from "next/link"
import { useAuth } from "./AuthProvider"
import { Button } from "./Button"

export interface NavbarProps {
  user?: { displayName?: string | null; email?: string | null } | null
  onLogout?: () => void
}

export function Navbar({ user: propUser, onLogout: propOnLogout }: NavbarProps) {
  const { user, signOut } = useAuth()
  const currentUser = propUser ?? user

  const handleLogout = async () => {
    await signOut()
    propOnLogout?.()
  }

  return (
    <nav className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="container flex items-center justify-between h-12">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif font-semibold text-brand-navy tracking-tight">QPAN</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-brand-navy">
            Bảng điều khiển
          </Link>
          {currentUser ? (
            <>
              <span className="hidden sm:inline-block text-sm text-neutral-600">{currentUser.email}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Đăng xuất
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-brand-navy hover:underline">
                Đăng nhập
              </Link>
              <Link href="/register" className="Button-as-link hidden sm:inline-block">
                <Button variant="secondary" size="sm">Tạo tài khoản</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
