"use client"

import { useState, useCallback } from "react"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"

interface DraftCard { id: string; question: string; answer: string }
interface DraftMCQ { id: string; question: string; options: string[]; correctAnswer: string }

export default function ReviewPage() {
  const [materials, setMaterials] = useState<Array<{ id: string; fileName: string; status: string }>>([
    { id: "mat-1", fileName: "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx", status: "uploaded" },
  ])
  const [parsed, setParsed] = useState<{
    sections: Array<{ heading: string; text: string }>
    draftFlashcards: DraftCard[]
    draftMCQs: DraftMCQ[]
    flagged: boolean
  } | null>(null)
  const [parsing, setParsing] = useState(false)
  const [approvedCards, setApprovedCards] = useState<DraftCard[]>([])
  const [approvedMCQs, setApprovedMCQs] = useState<DraftMCQ[]>([])

  const handleParse = useCallback(async (id: string) => {
    setParsing(true)
    try {
      const res = await fetch("/api/materials/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materialId: id }),
      })
      if (!res.ok) throw new Error("Phân tích thất bại")
      const json = await res.json()
      setParsed({
        sections: json.sections || [],
        draftFlashcards: (json.draftFlashcards || []).map((c: any, i: number) => ({ id: `fc-${i}`, question: c.question, answer: c.answer })),
        draftMCQs: (json.draftMCQs || []).map((m: any, i: number) => ({ id: `mcq-${i}`, question: m.question, options: m.options, correctAnswer: m.correctAnswer })),
        flagged: json.flagged || false,
      })
    } catch {
      // Firebase not configured — show a local demo parse so the flow is reviewable
      setParsed({
        sections: [{ heading: "Mục trích xuất demo", text: "Đây là nội dung trích xuất demo. Hiến pháp nước Cộng hòa Xã hội Chủ nghĩa Việt Nam định nghĩa nền quốc phòng dân tộc." }],
        draftFlashcards: [
          { id: "fc-0", question: "Nền quốc phòng ở Việt Nam được định nghĩa bởi gì?", answer: "Hiến pháp nước Cộng hòa Xã hội Chủ nghĩa Việt Nam." },
        ],
        draftMCQs: [
          { id: "mcq-0", question: "Nền quốc phòng ở Việt Nam được định nghĩa bởi gì?", options: ["Hiến pháp", "Bộ luật Dân sự", "Bộ luật Hình sự", "Bộ luật Lao động"], correctAnswer: "Hiến pháp" },
        ],
        flagged: false,
      })
      setMaterials((prev) => prev.map((m) => (m.id === id ? { ...m, status: "parsed" } : m)))
    } finally {
      setParsing(false)
    }
  }, [])

  const approveCard = (id: string) => {
    const c = parsed?.draftFlashcards.find((x) => x.id === id)
    if (c && !approvedCards.find((x) => x.id === id)) setApprovedCards([...approvedCards, c])
  }
  const rejectCard = (id: string) => {
    setApprovedCards(approvedCards.filter((x) => x.id !== id))
  }
  const approveMCQ = (id: string) => {
    const m = parsed?.draftMCQs.find((x) => x.id === id)
    if (m && !approvedMCQs.find((x) => x.id === id)) setApprovedMCQs([...approvedMCQs, m])
  }
  const rejectMCQ = (id: string) => {
    setApprovedMCQs(approvedMCQs.filter((x) => x.id !== id))
  }

  return (
    <Layout>
      <div className="container max-w-3xl mx-auto">
        <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Duyệt nội dung</h1>
        <p className="text-sm text-neutral-600 mb-8">Duyệt nội dung đã trích xuất và bản nháp tạo bởi AI trước khi công bố vào ngân hàng câu hỏi.</p>

        <Card padded>
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Tài liệu đã tải lên</h2>
          <div className="space-y-3">
            {materials.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-3 border rounded-lg bg-neutral-50/50">
                <div>
                  <p className="text-sm font-medium text-neutral-900">{m.fileName}</p>
                  <p className="text-xs text-neutral-500">{m.status}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => handleParse(m.id)} disabled={parsing || m.status === "parsed"}>
                    {parsing ? "Đang phân tích…" : m.status === "parsed" ? "Đã phân tích" : "Phân tích & duyệt"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {parsed && (
          <>
            <Card padded>
              <h2 className="font-serif font-semibold text-brand-navy mb-4">Các đoạn đã trích xuất</h2>
              {parsed.flagged && (
                <p className="mb-4 text-sm text-warning font-medium">⚠ Không phát hiện cấu trúc chương/chủ đề rõ ràng — nội dung được đánh dấu để duyệt thủ công.</p>
              )}
              <div className="space-y-3">
                {parsed.sections.map((s, i) => (
                  <div key={i} className="p-3 rounded-lg border border-neutral-200 bg-neutral-50/50">
                    <p className="text-sm font-medium text-brand-navy">{s.heading}</p>
                    <p className="text-sm text-neutral-700 mt-1">{s.text}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card padded>
              <h2 className="font-serif font-semibold text-brand-navy mb-4">Bản nháp thẻ nhớ</h2>
              <p className="text-xs text-neutral-500 mb-4">Tất cả bản nháp được tạo bởi AI từ tài liệu của bạn và phải được duyệt trước khi công bố.</p>
              <div className="space-y-3">
                {parsed.draftFlashcards.map((c) => (
                  <div key={c.id} className="p-3 rounded-lg border border-neutral-200 flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-900">{c.question}</p>
                      <p className="text-sm text-neutral-600 mt-1">{c.answer}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => approveCard(c.id)}>Duyệt</Button>
                      <Button variant="ghost" size="sm" onClick={() => rejectCard(c.id)}>Từ chối</Button>
                    </div>
                  </div>
                ))}
                {parsed.draftFlashcards.length === 0 && (
                  <p className="text-sm text-neutral-500">Không tạo bản nháp thẻ nhớ nào.</p>
                )}
              </div>
            </Card>

            <Card padded>
              <h2 className="font-serif font-semibold text-brand-navy mb-4">Bản nháp câu hỏi trắc nghiệm</h2>
              <p className="text-xs text-neutral-500 mb-4">Tất cả bản nháp được tạo bởi AI từ tài liệu của bạn và phải được duyệt trước khi công bố.</p>
              <div className="space-y-3">
                {parsed.draftMCQs.map((m) => (
                  <div key={m.id} className="p-3 rounded-lg border border-neutral-200 flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-900">{m.question}</p>
                      <ul className="text-sm text-neutral-600 mt-1 space-y-1 list-disc list-inside">
                        {m.options.map((o) => (
                          <li key={o}>{o === m.correctAnswer ? "• " : "  "}{o}</li>
                        ))}
                      </ul>
                      <p className="text-[10px] text-success font-medium mt-1">Đáp án đúng: {m.correctAnswer}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => approveMCQ(m.id)}>Duyệt</Button>
                      <Button variant="ghost" size="sm" onClick={() => rejectMCQ(m.id)}>Từ chối</Button>
                    </div>
                  </div>
                ))}
                {parsed.draftMCQs.length === 0 && (
                  <p className="text-sm text-neutral-500">Không tạo bản nháp trắc nghiệm nào.</p>
                )}
              </div>
            </Card>

            <div className="mt-6 flex gap-3">
              <Button variant="secondary" onClick={() => {
                setMaterials((prev) => [...prev, { id: `mat-${Date.now()}`, fileName: "Tài liệu mới", status: "uploaded" }])
              }}>Thêm tài liệu khác</Button>
              <Button onClick={() => {
                // Persist approved content (mock) — in Phase 8 this writes to Firestore
                alert(`Đã duyệt ${approvedCards.length} thẻ nhớ và ${approvedMCQs.length} câu hỏi trắc nghiệm vào ngân hàng câu hỏi.`)
              }}>Công bố nội dung đã duyệt</Button>
            </div>
          </>
        )}
      </div>
    </Layout>
  )
}
