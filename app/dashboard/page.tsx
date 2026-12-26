"use client"

import { useAuth } from "@/components/AuthProvider"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import {
  MOCK_FLASHCARDS,
  TOPICS,
  CHAPTERS,
  getStudyStats,
} from "@/data/realFlashcards"

function accuracyByTopic() {
  return TOPICS.map((topic) => {
    const cards = MOCK_FLASHCARDS.filter((c) => c.topicId === topic.id)
    const studied = cards.filter((c) => c.status).length
    const correct = cards.filter((c) => c.status === "known").length
    return {
      topic: topic.title,
      chapter: CHAPTERS.find((c) => c.id === topic.chapterId)?.title || "",
      studied,
      correct,
      accuracy: studied ? Math.round((correct / studied) * 100) : 0,
    }
  })
}

export default function DashboardPage() {
  const { user } = useAuth()
  const stats = getStudyStats()
  const topicAccuracy = accuracyByTopic()
  const weakTopics = topicAccuracy.filter((t) => t.studied > 0 && t.accuracy < 60)

  const stat = (label: string, value: React.ReactNode) => (
    <Card padded>
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="text-2xl font-serif font-bold text-neutral-900">{value}</p>
    </Card>
  )

  return (
    <Layout>
      <ProtectedRoute>
        <div className="container">
          <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">
            Bảng điều khiển{user?.email ? <span className="text-brand-navy">, {user.email.split("@")[0]}</span> : ""}
          </h1>
          <p className="text-sm text-neutral-600 mb-8">Tiến độ học tập cá nhân của bạn.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stat("Số câu đã học", stats.studied)}
            {stat("Đúng", stats.correct)}
            {stat("Sai", stats.incorrect)}
            {stat("Hàng đợi ôn tập", stats.unsure + stats.incorrect)}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card padded>
              <h2 className="font-serif font-semibold text-brand-navy mb-4">Độ chính xác theo chủ đề</h2>
              <div className="space-y-3">
                {topicAccuracy.map((t) => (
                  <div key={t.topic} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-900">{t.topic}</p>
                      <p className="text-xs text-neutral-500">{t.chapter}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-serif font-bold text-neutral-900">{t.accuracy}%</p>
                      <p className="text-[10px] text-neutral-400">{t.studied} câu đã học</p>
                    </div>
                  </div>
                ))}
                {topicAccuracy.length === 0 && (
                  <p className="text-sm text-neutral-500">Chưa có dữ liệu.</p>
                )}
              </div>
            </Card>

            <Card padded>
              <h2 className="font-serif font-semibold text-brand-navy mb-4">Khuyến nghị ôn tập</h2>
              <div className="space-y-3">
                {weakTopics.length > 0 ? (
                  <div className="space-y-2">
                    {weakTopics.map((t) => (
                      <div key={t.topic} className="flex items-center justify-between p-3 bg-warning/10 rounded-lg border border-warning/20">
                        <div>
                          <p className="text-sm font-medium text-neutral-900">{t.topic}</p>
                          <p className="text-xs text-neutral-600">{t.accuracy}% độ chính xác — khuyên ôn tập</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => {}}>
                          Ôn tập
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-neutral-500">Chưa có điểm yếu nào. Học tiếp nhé!</p>
                )}
                <p className="mt-4 text-xs text-neutral-400">
                  Các thẻ nhớ sai và chưa chắc được đưa vào hàng đợi ôn tập trong phiên học thẻ nhớ.
                </p>
              </div>
            </Card>
          </div>

          <Card padded>
            <h2 className="font-serif font-semibold text-brand-navy mb-4">Lịch sử kiểm tra trắc nghiệm</h2>
            <p className="text-sm text-neutral-600 mb-4">
              Kết quả kiểm tra sẽ hiển thị ở đây sau khi bạn làm bài. (Dữ liệu sẽ được lưu vào Firebase trong Pha 7.)
            </p>
            <div className="text-sm text-neutral-500 italic">Chưa có lịch sử nào.</div>
          </Card>
        </div>
      </ProtectedRoute>
    </Layout>
  )
}
