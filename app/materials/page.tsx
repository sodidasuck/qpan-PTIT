"use client"

import { useState } from "react"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"

export default function MaterialsPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null)
    setMessage("")
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return
    setUploading(true)
    setMessage("")
    try {
      const formData = new FormData()
      formData.append("file", file)
      const res = await fetch("/api/materials/upload", { method: "POST", body: formData })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || "Tải lên thất bại")
      setMessage(`Đã tải lên "${json.fileName}" — sẵn sàng phân tích.`)
      setFile(null)
    } catch (err: any) {
      setMessage(err.message || "Tải lên thất bại")
    } finally {
      setUploading(false)
    }
  }

  const allowed = [".pdf", ".docx", ".doc", ".txt"]
  const ext = file ? "." + file.name.split(".").pop()?.toLowerCase() : ""
  const validExt = allowed.includes(ext)

  return (
    <Layout>
      <div className="container max-w-2xl mx-auto">
        <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Tài liệu học tập</h1>
        <p className="text-sm text-neutral-600 mb-8">
          Tải lên tài liệu học tập (PDF, DOCX, DOC, TXT). Nội dung sẽ được trích xuất và đưa vào hàng đợi duyệt trước khi trở thành thẻ nhớ hoặc câu hỏi trắc nghiệm.
        </p>

        <Card padded>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Chọn tệp</label>
              <input
                type="file"
                accept=".pdf,.docx,.doc,.txt"
                onChange={handleChange}
                className="block w-full text-sm text-neutral-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-navy file:text-white hover:file:bg-brand-indigo"
              />
              {file && !validExt && (
                <p className="mt-2 text-xs text-error">Chỉ hỗ trợ tệp PDF, DOCX, DOC và TXT.</p>
              )}
            </div>
            {message && (
              <p className={`text-sm ${message.startsWith("Đã tải lên") ? "text-success" : "text-error"}`}>
                {message}
              </p>
            )}
            <Button type="submit" disabled={uploading || !file || !validExt} className="w-full">
              {uploading ? "Đang tải lên…" : "Tải lên tài liệu"}
            </Button>
          </form>
        </Card>

        <Card padded>
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Cách thức nhập nội dung hoạt động</h2>
          <ol className="list-disc list-inside text-sm text-neutral-600 space-y-2">
            <li>Tải lên tài liệu học tập — tài liệu được lưu riêng tư dưới tài khoản của bạn.</li>
            <li>Hệ thống trích xuất văn bản và xác định các chương, chủ đề, định nghĩa chính.</li>
            <li>Bản nháp thẻ nhớ và câu hỏi trắc nghiệm được tạo kèm nguồn tham chiếu (tài liệu, chương, trang).</li>
            <li>Duyệt và sửa từng bản nháp trước khi công bố vào ngân hàng câu hỏi — không có gì được công bố tự động.</li>
          </ol>
          <p className="mt-4 text-xs text-neutral-400">
            Không có nội dung nào bị thêm vào ngoài tài liệu bạn tải lên. Nội dung mơ hồ hoặc mâu thuẫn được đánh dấu để duyệt.
          </p>
        </Card>
      </div>
    </Layout>
  )
}
