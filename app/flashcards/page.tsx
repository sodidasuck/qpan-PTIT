import Link from "next/link"
import { Card } from "@/components/Card"
import { CHAPTERS, TOPICS } from "@/data/realFlashcards"
import { Layout } from "@/components/Layout"

export default function FlashcardsPage() {
  return (
    <Layout>
      <div className="container">
        <h1 className="font-serif font-bold text-3xl text-neutral-900 mb-2">Thẻ nhớ</h1>
        <p className="text-sm text-neutral-600 mb-8">Học theo chương hoặc chủ đề.</p>

        <section className="mb-12">
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Theo chương</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHAPTERS.map((chapter) => {
              const topics = TOPICS.filter((t) => t.chapterId === chapter.id)
              return (
                <Card key={chapter.id} padded>
                  <h3 className="font-serif font-semibold text-brand-navy">{chapter.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                    {topics.map((topic) => (
                      <li key={topic.id}>
                        <Link
                          href={`/flashcards/study?topic=${topic.id}`}
                          className="block hover:text-brand-navy"
                        >
                          {topic.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card>
              )
            })}
          </div>
        </section>

        <Card padded>
          <h2 className="font-serif font-semibold text-brand-navy mb-4">Ôn tập toàn bộ khóa học</h2>
          <p className="mb-4 text-sm text-neutral-600">
            Học mọi thẻ trong khóa học, các thẻ sai và chưa chắc sẽ được đưa vào hàng đợi ôn tập.
          </p>
          <Link href="/flashcards/study?course=nat-def-1" className="inline-flex items-center gap-2 text-brand-navy font-medium hover:underline">
            Bắt đầu ôn tập khóa học →
          </Link>
        </Card>
      </div>
    </Layout>
  )
}
