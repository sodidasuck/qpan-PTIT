"use client"

import { useState, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import {
  QuizQuestion,
  MOCK_QUESTIONS,
  getQuestionsByTopic,
  getQuestionsByCourse,
} from "@/data/realQuiz"

interface QuizReviewProps {
  topicId?: string
  courseId?: string
}

export function QuizReview({ topicId, courseId }: QuizReviewProps) {
  const router = useRouter()

  const pool = useMemo(() => {
    if (topicId) return getQuestionsByTopic(topicId)
    if (courseId) return getQuestionsByCourse(courseId)
    return MOCK_QUESTIONS
  }, [topicId, courseId])

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [answers, setAnswers] = useState<{ questionId: string; isCorrect: boolean }[]>([])
  const [finished, setFinished] = useState(false)

  const current = pool[index]

  const isCorrect = useCallback((q: QuizQuestion, optionId: string) => q.correctOptionId === optionId, [])

  const submitAnswer = useCallback(() => {
    if (!current || !selected) return
    const correct = isCorrect(current, selected)
    setAnswers((prev) => [...prev, { questionId: current.id, isCorrect: correct }])
    setShowFeedback(true)
  }, [current, selected, isCorrect])

  const nextQuestion = useCallback(() => {
    setSelected(null)
    setShowFeedback(false)
    if (index < pool.length - 1) {
      setIndex(index + 1)
    } else {
      setFinished(true)
    }
  }, [index, pool.length])

  const restart = useCallback(() => {
    setIndex(0)
    setSelected(null)
    setShowFeedback(false)
    setAnswers([])
    setFinished(false)
  }, [])

  if (finished) {
    const correctCount = answers.filter((a) => a.isCorrect).length
    const percent = pool.length ? Math.round((correctCount / pool.length) * 100) : 0
    return (
      <Layout>
        <div className="container max-w-md mx-auto py-12">
          <Card padded>
            <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Hoàn thành trắc nghiệm</h1>
            <p className="text-4xl font-serif font-bold text-brand-navy mb-2">{percent}%</p>
            <p className="text-sm text-neutral-600 mb-6">
              {correctCount} của {pool.length} câu đúng
            </p>
            <div className="flex gap-3">
              <Button onClick={() => router.replace("/quiz")}>Về kiểm tra trắc nghiệm</Button>
              <Button variant="secondary" onClick={restart}>
                Làm lại
              </Button>
            </div>
          </Card>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="container max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif font-bold text-3xl text-neutral-900">Trắc nghiệm</h1>
          <p className="text-sm text-neutral-600">
            Câu {index + 1} của {pool.length}
          </p>
        </div>

        <Card padded>
          <p className="text-lg font-serif text-neutral-900 leading-relaxed mb-6">
            {current.question}
          </p>
          <div className="space-y-3">
            {current.options.map((opt) => (
              <Button
                key={opt.id}
                variant={selected === opt.id ? "primary" : "secondary"}
                size="md"
                className="w-full text-left justify-start"
                onClick={() => setSelected(opt.id)}
                disabled={showFeedback}
              >
                {opt.text}
              </Button>
            ))}
          </div>

          {showFeedback && current && selected && (
            <div className="mt-5 p-4 rounded-lg border">
              {isCorrect(current, selected) ? (
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-success">✓</span>
                  <div>
                    <p className="text-sm font-medium text-success">Đúng</p>
                    {current.explanation && (
                      <p className="text-sm text-neutral-600 mt-1">{current.explanation}</p>
                    )}
                    {current.sourceDoc && (
                      <p className="text-[10px] text-neutral-400 italic mt-2">
                        Nguồn: {current.sourceDoc}{current.sourcePage ? `, trang ${current.sourcePage}` : ""}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-error">✗</span>
                  <div>
                    <p className="text-sm font-medium text-error">Sai</p>
                    <p className="text-sm text-neutral-600 mt-1">
                      Đáp án đúng là:{" "}
                      {current.options.find((o) => o.id === current.correctOptionId)?.text}
                    </p>
                    {current.explanation && (
                      <p className="text-sm text-neutral-600 mt-1">{current.explanation}</p>
                    )}
                    {current.sourceDoc && (
                      <p className="text-[10px] text-neutral-400 italic mt-2">
                        Nguồn: {current.sourceDoc}{current.sourcePage ? `, trang ${current.sourcePage}` : ""}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex gap-3">
            {showFeedback ? (
              <Button onClick={nextQuestion} className="flex-1">
                {index < pool.length - 1 ? "Câu tiếp theo" : "Kết thúc"}
              </Button>
            ) : (
              <Button onClick={submitAnswer} className="flex-1" disabled={!selected}>
                Nộp đáp án
              </Button>
            )}
          </div>
        </Card>
      </div>
    </Layout>
  )
}

export default async function QuizReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const topicId = typeof params.topic === "string" ? params.topic : undefined
  const courseId = typeof params.course === "string" ? params.course : undefined
  return <QuizReview topicId={topicId} courseId={courseId} />
}
