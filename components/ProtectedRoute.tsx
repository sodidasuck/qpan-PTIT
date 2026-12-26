"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useAuth } from "./AuthProvider"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!user) router.replace("/login")
  }, [user, loading, router])

  if (loading) return null
  if (!user) return null

  return <>{children}</>
}
