"use client"

import { useState, useCallback, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import {
  Flashcard,
  CardStatus,
  MOCK_FLASHCARDS,
  getFlashcardsByTopic,
  getFlashcardsByCourse,
  getReviewQueue,
  getStudyStats,
} from "@/data/realFlashcards"

const STATUS_LABELS: Record<CardStatus, string> = {
  known: "Đã biết / Đúng",
  unknown: "Sai",
  unsure: "Chưa chắc / Ôn lại",
}

const STATUS_COLORS: Record<CardStatus, string> = {
  known: "bg-success/10 text-success border-success/20",
  unknown: "bg-error/10 text-error border-error/20",
  unsure: "bg-warning/10 text-warning border-warning/20",
}

interface StudyViewProps {
  topicId?: string
  courseId?: string
}

export function StudyView({ topicId, courseId }: StudyViewProps) {
  const router = useRouter()
  const [cards, setCards] = useState<Flashcard[]>([])
  const [index, setIndex] = useState(0)
  const [reviewMode, setReviewMode] = useState(false)
  const [lastAction, setLastAction] = useState<{ status: CardStatus; id: string } | null>(null)

  const activeCards = useMemo(() => {
    if (reviewMode) return getReviewQueue()
    if (topicId) return getFlashcardsByTopic(topicId)
    if (courseId) return getFlashcardsByCourse(courseId)
    return MOCK_FLASHCARDS
  }, [topicId, courseId, reviewMode])

  useEffect(() => {
    if (!reviewMode) {
      setCards([...activeCards].sort(() => Math.random() - 0.5))
      setIndex(0)
    }
  }, [activeCards, reviewMode])

  const current = cards[index]
  const hasNext = index < cards.length - 1

  const classify = useCallback(
    (status: CardStatus) => {
      if (!current) return
      setCards((prev) =>
        prev.map((c) =>
          c.id === current.id ? { ...c, status, reviewedAt: new Date().toISOString() } : c
        )
      )
      setLastAction({ status, id: current.id })
      if (hasNext) {
        setIndex((i) => i + 1)
      } else {
        setReviewMode(true)
      }
    },
    [current, hasNext]
  )

  const shuffle = useCallback(() => {
    setCards([...activeCards].sort(() => Math.random() - 0.5))
    setIndex(0)
  }, [activeCards])

  const stats = getStudyStats()

  if (cards.length === 0) {
    return (
      <Layout>
        <div className="container max-w-md mx-auto py-12">
          <Card padded>
            <h2 className="font-serif font-semibold text-brand-navy text-2xl mb-4">Không có thẻ</h2>
            <p className="text-sm text-neutral-600 mb-6">
              Không tìm thấy thẻ nhớ cho lựa chọn này.
            </p>
            <Button onClick={() => router.replace("/flashcards")}>Về chủ đề</Button>
          </Card>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="container max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-serif font-bold text-3xl text-neutral-900">
              {reviewMode ? "Hàng đợi ôn tập" : "Thẻ nhớ"}
            </h1>
            <p className="text-sm text-neutral-600">
              Thẻ {index + 1} của {cards.length}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={shuffle}
              disabled={reviewMode || (!hasNext && index === 0)}
            >
              Trộn lẫn
            </Button>
            {reviewMode && (
              <Button variant="secondary" size="sm" onClick={() => setReviewMode(false)}>
                Về bộ thẻ
              </Button>
            )}
          </div>
        </div>

        <Card padded className="min-h-[340px] flex flex-col items-center justify-center text-center">
          <div className="w-full max-w-lg">
            <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">Câu hỏi</p>
            <p className="text-xl font-serif text-neutral-900 leading-relaxed mb-6">
              {current.question}
            </p>
            <p className="text-xs font-medium text-brand-navy/70 uppercase tracking-wider mb-4">
              Đáp án
            </p>
            <p className="text-xl font-serif text-neutral-800 leading-relaxed">{current.answer}</p>
            {current.sourceDoc && (
              <p className="mt-4 text-[10px] text-neutral-400 italic">
                Nguồn: {current.sourceDoc}{current.sourcePage ? `, trang ${current.sourcePage}` : ""}
              </p>
            )}
          </div>
        </Card>
        <p className="mt-6 text-xs text-neutral-400 text-center">
          Đáp án hiện trên thẻ — chọn trạng thái để đánh dấu và sang câu tiếp theo.
        </p>

        <div className="mt-8 flex items-center justify-between gap-3">
          <div className="text-sm font-medium text-neutral-600">
            Trạng thái:{current.status ? (
              <span
                className={`ml-2 px-2 py-0.5 rounded text-xs font-medium border ${STATUS_COLORS[current.status]}`}
              >
                {STATUS_LABELS[current.status]}
              </span>
            ) : (
              <span className="ml-2 text-neutral-400">Chưa học</span>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => classify("known")}
            >
              Đã biết / Đúng
            </Button>
            <Button variant="ghost" size="sm" onClick={() => classify("unsure")}>
              Chưa chắc
            </Button>
            <Button variant="danger" size="sm" onClick={() => classify("unknown")}>
              Sai
            </Button>
          </div>
        </div>

        {lastAction && (
          <p className="mt-4 text-sm text-success font-medium">
            Đã đánh dấu {STATUS_LABELS[lastAction.status]} — thẻ đã lưu.
          </p>
        )}

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-4 gap-4 border-t border-neutral-200 pt-6">
          {[
            { label: "Đã học", value: stats.studied },
            { label: "Đúng", value: stats.correct },
            { label: "Sai", value: stats.incorrect },
            { label: "Chưa chắc", value: stats.unsure },
          ].map((s) => (
            <Card key={s.label} padded>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">{s.label}</p>
              <p className="text-xl font-serif font-bold text-neutral-900">{s.value}</p>
            </Card>
          ))}
        </div>

        {!hasNext && !reviewMode && (
          <p className="mt-6 text-sm text-neutral-600 text-center">
            Bạn đã hết bộ thẻ này. Các thẻ chưa chắc và sai được chuyển vào hàng đợi ôn tập.
          </p>
        )}
      </div>
    </Layout>
  )
}
