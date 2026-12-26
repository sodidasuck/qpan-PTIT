import Link from "next/link"
import { Card } from "@/components/Card"
import { LESSONS } from "@/data/realQuiz"
import { Layout } from "@/components/Layout"

export default function QuizPage() {
  return (
    <Layout>
      <div className="container">
        <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Kiểm tra trắc nghiệm</h1>
        <p className="text-sm text-neutral-600 mb-8">Kiểm tra hiểu biết với các câu hỏi trắc nghiệm nhiều lựa chọn.</p>

        <section className="mb-12">
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Theo chủ đề</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LESSONS.map((lesson) => (
              <Card key={lesson.id} padded>
                <h3 className="font-serif font-semibold text-brand-navy">{lesson.title}</h3>
                <Link
                  href={`/quiz/take?topic=${lesson.id}`}
                  className="inline-flex items-center gap-2 text-brand-navy font-medium text-sm hover:underline"
                >
                  Làm bài kiểm tra →
                </Link>
              </Card>
            ))}
          </div>
        </section>

        <Card padded>
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Kiểm tra toàn bộ khóa học</h2>
          <p className="mb-4 text-sm text-neutral-600">
            Các câu hỏi ngẫu nhiên trên toàn khóa học. Số lượng câu có thể cấu hình.
          </p>
          <Link
            href="/quiz/take?course=nat-def-1"
            className="inline-flex items-center gap-2 text-brand-navy font-medium text-sm hover:underline"
          >
            Bắt đầu kiểm tra toàn bộ khóa học →
          </Link>
        </Card>

        <Card padded>
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Ôn tập trắc nghiệm</h2>
          <p className="mb-4 text-sm text-neutral-600">
            Làm từng câu một, xem kết quả ngay và tổng kết điểm số khi hết bộ câu.
          </p>
          <Link
            href="/quiz/review?course=nat-def-1"
            className="inline-flex items-center gap-2 text-brand-navy font-medium text-sm hover:underline"
          >
            Bắt đầu ôn tập trắc nghiệm →
          </Link>
        </Card>
      </div>
    </Layout>
  )
}
