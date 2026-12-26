"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Card } from "@/components/Card"
import { Layout } from "@/components/Layout"
import { useAuth } from "@/components/AuthProvider"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { signIn } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    try {
      await signIn(email, password)
      router.replace("/dashboard")
    } catch (err: any) {
      setError(err.message || "Đăng nhập thất bại")
    }
  }

  return (
    <Layout>
      <div className="container max-w-md mx-auto">
        <Card>
          <h2 className="font-serif font-semibold text-brand-navy text-2xl mb-6">Đăng nhập</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Mật khẩu" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="text-sm text-error">{error}</p>}
            <Button type="submit" className="w-full">Đăng nhập</Button>
          </form>
          <p className="mt-6 text-sm text-center text-neutral-600">
            Chưa có tài khoản?{" "}
            <Link href="/register" className="text-brand-navy hover:underline font-medium">
              Tạo tài khoản
            </Link>
          </p>
          <p className="mt-4 text-sm text-center text-neutral-600">
            <Link href="/forgot-password" className="text-brand-navy hover:underline text-sm">
              Quên mật khẩu?
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  )
}
