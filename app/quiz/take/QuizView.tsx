"use client"

import { useState, useCallback, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/Card"
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import {
  QuizQuestion,
  Confidence,
  CardStatus,
  MOCK_QUESTIONS,
  getQuestionsByTopic,
  getQuestionsByChapter,
  getQuestionsByCourse,
  pickRandomQuestions,
} from "@/data/realQuiz"

interface QuizViewProps {
  topicId?: string
  courseId?: string
}

const QUESTION_COUNTS = [5, 10, 15]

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

export function QuizView({ topicId, courseId }: QuizViewProps) {
  const router = useRouter()

  const pool = useMemo(() => {
    if (topicId) return getQuestionsByTopic(topicId)
    if (courseId) return getQuestionsByCourse(courseId)
    return MOCK_QUESTIONS
  }, [topicId, courseId])

  // Setup stage
  const [questionCount, setQuestionCount] = useState(5)
  const [started, setStarted] = useState(false)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])

  // Quiz stage
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [confidence, setConfidence] = useState<Confidence | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState<{ questionId: string; selectedOptionId: string; isCorrect: boolean; confidence: Confidence }[]>([])

  const currentQuestion = questions[currentIndex]

  useEffect(() => {
    if (!started && pool.length > 0) {
      setQuestions(pickRandomQuestions(pool, questionCount))
    }
  }, [started, pool, questionCount])

  const startQuiz = () => {
    setStarted(true)
    setQuestions(pickRandomQuestions(pool, questionCount))
  }

  const isCorrect = (q: QuizQuestion, optionId: string) => q.correctOptionId === optionId

  const selectOption = (optionId: string, conf: Confidence) => {
    setSelectedOptionId(optionId)
    setConfidence(conf)
  }

  const submitAnswer = () => {
    if (!currentQuestion || !selectedOptionId || !confidence) return
    const correct = isCorrect(currentQuestion, selectedOptionId)
    const q = MOCK_QUESTIONS.find((x) => x.id === currentQuestion.id)
    if (q) {
      Object.assign(q, { status: correct ? "known" : "unknown" })
    }
    setAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, selectedOptionId, isCorrect: correct, confidence },
    ])
    setShowFeedback(true)
    setQuestions([...questions])
  }

  const nextQuestion = () => {
    setSelectedOptionId(null)
    setConfidence(null)
    setShowFeedback(false)
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setSubmitted(true)
    }
  }

  if (!started) {
    return (
      <Layout>
        <div className="container max-w-md mx-auto py-12">
          <Card padded>
            <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Bài kiểm tra mới</h1>
            <p className="text-sm text-neutral-600 mb-6">
              {topicId ? "Kiểm tra theo chủ đề" : "Kiểm tra toàn bộ khóa học"} — các câu hỏi ngẫu nhiên.
            </p>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-neutral-700">Số lượng câu hỏi</label>
              <div className="flex gap-2">
                {QUESTION_COUNTS.map((n) => (
                  <Button
                    key={n}
                    variant={questionCount === n ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => setQuestionCount(n)}
                  >
                    {n}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-neutral-500">
                Số câu có sẵn trong lựa chọn này: {pool.length}
              </p>
              <Button onClick={startQuiz} className="w-full" disabled={pool.length === 0}>
                Bắt đầu làm bài
              </Button>
            </div>
          </Card>
        </div>
      </Layout>
    )
  }

  if (submitted) {
    const correctCount = answers.filter((a) => a.isCorrect).length
    const percent = Math.round((correctCount / questions.length) * 100)
    return (
      <Layout>
        <div className="container max-w-md mx-auto py-12">
          <Card padded>
            <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Hoàn thành bài kiểm tra</h1>
            <p className="text-4xl font-serif font-bold text-brand-navy mb-2">{percent}%</p>
            <p className="text-sm text-neutral-600 mb-6">
              {correctCount} của {questions.length} câu đúng
            </p>
            <div className="space-y-3 mb-6">
              {answers.map((a, i) => {
                const q = questions.find((x) => x.id === a.questionId)
                return (
                  <Card key={i} padded>
                    <div className="flex items-start gap-3">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${a.isCorrect ? "bg-success text-white" : "bg-error text-white"}`}>
                        {a.isCorrect ? "✓" : "✗"}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-900">{q?.question}</p>
                        <p className="text-xs text-neutral-500 mt-1">
                          Đáp án của bạn:{" "}
                          {a.isCorrect ? "Đúng" : "Sai"} • Mức độ tin cậy:{" "}
                          {a.confidence === "correct" ? "Rất chắc" : a.confidence === "incorrect" ? "Chắc là sai" : "Chưa chắc"}
                        </p>
                        {q?.explanation && (
                          <p className="text-xs text-neutral-600 mt-1 italic">{q.explanation}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
            <div className="flex gap-3">
              <Button onClick={() => router.replace("/quiz")}>Về kiểm tra trắc nghiệm</Button>
              <Button variant="secondary" onClick={() => router.replace("/quiz/take?" + (topicId ? `topic=${topicId}` : `course=${courseId}`))}>
                Làm lại
              </Button>
            </div>
          </Card>
        </div>
      </Layout>
    )
  }

  const progress = ((currentIndex) / questions.length) * 100

  return (
    <Layout>
      <div className="container max-w-lg mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-neutral-600">Câu {currentIndex + 1} của {questions.length}</span>
            <span className="text-sm text-brand-navy font-medium">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-1.5">
            <div className="bg-brand-navy h-1.5 rounded-full" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <Card padded>
          {currentQuestion.status && (
            <span
              className={`mb-4 px-2 py-0.5 rounded text-xs font-medium border ${STATUS_COLORS[currentQuestion.status]}`}
            >
              {STATUS_LABELS[currentQuestion.status]}
            </span>
          )}
          <p className="text-lg font-serif text-neutral-900 leading-relaxed mb-6">{currentQuestion.question}</p>
          <div className="space-y-3">
            {currentQuestion.options.map((opt) => (
              <Button
                key={opt.id}
                variant={selectedOptionId === opt.id ? "primary" : "secondary"}
                size="md"
                className="w-full text-left justify-start"
                onClick={() => {
                  selectOption(opt.id, "unsure")
                }}
                disabled={showFeedback}
              >
                {opt.text}
              </Button>
            ))}
          </div>

          {selectedOptionId && !showFeedback && (
            <div className="mt-5 space-y-2">
              <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Mức độ tin cậy của bạn</p>
              <div className="flex gap-2">
                {["correct", "incorrect", "unsure"].map((c) => (
                  <Button
                    key={c}
                    variant={confidence === c ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setConfidence(c as Confidence)}
                  >
                    {c === "correct" ? "Rất chắc" : c === "incorrect" ? "Chắc là sai" : "Chưa chắc"}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            {showFeedback ? (
              <Button onClick={nextQuestion} className="flex-1">
                {currentIndex < questions.length - 1 ? "Câu tiếp theo" : "Kết thúc"}
              </Button>
            ) : (
              <>
                <Button onClick={submitAnswer} className="flex-1" disabled={!selectedOptionId || !confidence}>
                  Nộp đáp án
                </Button>
                <Button variant="ghost" onClick={nextQuestion} disabled={currentIndex === questions.length - 1}>
                  Bỏ qua
                </Button>
              </>
            )}
          </div>

          {showFeedback && currentQuestion && selectedOptionId && (
            <div className="mt-5 p-4 rounded-lg border">
              {isCorrect(currentQuestion, selectedOptionId) ? (
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-success">✓</span>
                  <div>
                    <p className="text-sm font-medium text-success">Đúng</p>
                    {currentQuestion.explanation && (
                      <p className="text-sm text-neutral-600 mt-1">{currentQuestion.explanation}</p>
                    )}
                    {currentQuestion.sourceDoc && (
                      <p className="text-[10px] text-neutral-400 italic mt-2">
                        Nguồn: {currentQuestion.sourceDoc}{currentQuestion.sourcePage ? `, trang ${currentQuestion.sourcePage}` : ""}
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
                      {currentQuestion.options.find((o) => o.id === currentQuestion.correctOptionId)?.text}
                    </p>
                    {currentQuestion.explanation && (
                      <p className="text-sm text-neutral-600 mt-1">{currentQuestion.explanation}</p>
                    )}
                    {currentQuestion.sourceDoc && (
                      <p className="text-[10px] text-neutral-400 italic mt-2">
                        Nguồn: {currentQuestion.sourceDoc}{currentQuestion.sourcePage ? `, trang ${currentQuestion.sourcePage}` : ""}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </Layout>
  )
}
