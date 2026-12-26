import { QuizView } from "./QuizView"

export default async function QuizTakePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const topicId = typeof params.topic === "string" ? params.topic : undefined
  const courseId = typeof params.course === "string" ? params.course : undefined

  return <QuizView topicId={topicId} courseId={courseId} />
}
