import Link from "next/link"
import { Button } from "@/components/Button"
import { Card } from "@/components/Card"

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="container py-12">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-neutral-900 tracking-tight sm:text-5xl">
            Học Giáo dục quốc phòng và an ninh
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Thẻ nhớ, câu hỏi trắc nghiệm và theo dõi tiến độ học tập cá nhân cho môn học của bạn.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/flashcards">
              <Button size="lg">Học thẻ nhớ</Button>
            </Link>
            <Link href="/flashcards/study?course=nat-def-1" className="Button-as-link">
              <Button variant="secondary" size="lg">Ôn tập toàn bộ khóa học</Button>
            </Link>
            <Link href="/quiz" className="Button-as-link">
              <Button variant="secondary" size="lg">Làm bài kiểm tra</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50/50 py-12">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card padded>
            <h3 className="font-serif font-semibold text-brand-navy">Thẻ nhớ</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Lật thẻ, đánh dấu đã biết / chưa chắc / sai, và ôn tập những gì bạn cần nhất.
            </p>
          </Card>
          <Card padded>
            <h3 className="font-serif font-semibold text-brand-navy">Kiểm tra trắc nghiệm</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Bộ câu hỏi ngẫu nhiên với giải thích và độ chính xác theo chủ đề.
            </p>
          </Card>
          <Card padded>
            <h3 className="font-serif font-semibold text-brand-navy">Tiến độ</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Bảng điều khiển hiển thị độ chính xác theo chủ đề, chương và hàng đợi ôn tập của bạn.
            </p>
          </Card>
        </div>
      </section>
    </div>
  )
}
