"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Card } from "@/components/Card"
import { Layout } from "@/components/Layout"
import { useAuth } from "@/components/AuthProvider"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const { resetPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setMessage("")
    try {
      await resetPassword(email)
      setMessage("Một liên kết đặt lại mật khẩu đã được gửi đến email của bạn.")
    } catch (err: any) {
      setError(err.message || "Đặt lại mật khẩu thất bại")
    }
  }

  return (
    <Layout>
      <div className="container max-w-md mx-auto">
        <Card>
          <h2 className="font-serif font-semibold text-brand-navy text-2xl mb-6">Đặt lại mật khẩu</h2>
          <p className="mb-6 text-sm text-neutral-600">
            Nhập email của bạn và chúng tôi sẽ gửi liên kết để đặt lại mật khẩu.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            {error && <p className="text-sm text-error">{error}</p>}
            {message && <p className="text-sm text-success">{message}</p>}
            <Button type="submit" className="w-full">Gửi liên kết đặt lại</Button>
          </form>
          <p className="mt-6 text-sm text-center text-neutral-600">
            Nhớ mật khẩu?{" "}
            <Link href="/login" className="text-brand-navy hover:underline font-medium">
              Đăng nhập
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  )
}
