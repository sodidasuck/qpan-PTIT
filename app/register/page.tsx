"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Card } from "@/components/Card"
import { Layout } from "@/components/Layout"
import { useAuth } from "@/components/AuthProvider"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { signUp } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    try {
      await signUp(email, password, name)
      router.replace("/dashboard")
    } catch (err: any) {
      setError(err.message || "Đăng ký thất bại")
    }
  }

  return (
    <Layout>
      <div className="container max-w-md mx-auto">
        <Card>
          <h2 className="font-serif font-semibold text-brand-navy text-2xl mb-6">Tạo tài khoản</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Họ và tên" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Mật khẩu" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="text-sm text-error">{error}</p>}
            <Button type="submit" className="w-full">Tạo tài khoản</Button>
          </form>
          <p className="mt-6 text-sm text-center text-neutral-600">
            Đã có tài khoản?{" "}
            <Link href="/login" className="text-brand-navy hover:underline font-medium">
              Đăng nhập
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  )
}
