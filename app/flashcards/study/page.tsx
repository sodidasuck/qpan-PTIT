import { StudyView } from "./StudyView"

export default async function StudyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const topicId = typeof params.topic === "string" ? params.topic : undefined
  const courseId = typeof params.course === "string" ? params.course : undefined

  return <StudyView topicId={topicId} courseId={courseId} />
}
