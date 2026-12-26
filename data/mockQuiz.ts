export type Confidence = "correct" | "incorrect" | "unsure"

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  courseId: string
  chapterId?: string
  topicId?: string
  question: string
  options: QuizOption[]
  correctOptionId: string
  explanation?: string
  sourceDoc?: string
  sourcePage?: number
}

export interface QuizSession {
  id: string
  userId: string
  courseId: string
  topicId?: string
  questionCount: number
  score: number
  answers: QuizAnswer[]
  startedAt: string
  completedAt: string
}

export interface QuizAnswer {
  questionId: string
  selectedOptionId: string
  isCorrect: boolean // objective correctness
  confidence: Confidence // subjective confidence, separate from correctness
  explanationShown: boolean
}

export const MOCK_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-1",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-1",
    question: "Which document defines the constitutional basis of national defense in Vietnam?",
    options: [
      { id: "q-1-a", text: "The Constitution of the Socialist Republic of Vietnam" },
      { id: "q-1-b", text: "The Law on National Defense" },
      { id: "q-1-c", text: "The National Security Strategy" },
      { id: "q-1-d", text: "The Defense White Paper" },
    ],
    correctOptionId: "q-1-a",
    explanation: "Article on national defense in the Constitution establishes the legal foundation for the people's armed forces and the defense of the Fatherland.",
    sourceDoc: "Constitution of the Socialist Republic of Vietnam 2013",
    sourcePage: 45,
  },
  {
    id: "q-2",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-1",
    question: "Who is the supreme commander of the Vietnam People's Armed Forces?",
    options: [
      { id: "q-2-a", text: "The Prime Minister" },
      { id: "q-2-b", text: "The Minister of National Defense" },
      { id: "q-2-c", text: "The President" },
      { id: "q-2-d", text: "The General Secretary" },
    ],
    correctOptionId: "q-2-c",
    explanation: "The President is the supreme commander of the armed forces and Chairman of the National Defense and Security Council.",
    sourceDoc: "Constitution of the Socialist Republic of Vietnam 2013",
    sourcePage: 47,
  },
  {
    id: "q-3",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-2",
    question: "Which of the following is NOT part of the Vietnam People's Armed Forces?",
    options: [
      { id: "q-3-a", text: "Vietnam People's Army" },
      { id: "q-3-b", text: "Vietnam People's Public Security" },
      { id: "q-3-c", text: "Civil Defense Force" },
      { id: "q-3-d", text: "Provincial People's Committees" },
    ],
    correctOptionId: "q-3-d",
    explanation: "People's Committees are administrative bodies, not part of the armed forces.",
    sourceDoc: "Law on National Defense 2018",
    sourcePage: 12,
  },
  {
    id: "q-4",
    courseId: "nat-def-1",
    chapterId: "ch-2",
    topicId: "topic-3",
    question: "Which area is NOT one of the pillars of Vietnam's national security strategy?",
    options: [
      { id: "q-4-a", text: "Political security" },
      { id: "q-4-b", text: "Economic security" },
      { id: "q-4-c", text: "Space exploration" },
      { id: "q-4-d", text: "Information security" },
    ],
    correctOptionId: "q-4-c",
    explanation: "The pillars are political, national defense, economic, social, information, and environmental security.",
    sourceDoc: "National Security Strategy 2021-2030",
    sourcePage: 23,
  },
  {
    id: "q-5",
    courseId: "nat-def-1",
    chapterId: "ch-2",
    topicId: "topic-4",
    question: "What does cybersecurity protect within national security?",
    options: [
      { id: "q-5-a", text: "Only public websites" },
      { id: "q-5-b", text: "State secrets, critical infrastructure, and military communications" },
      { id: "q-5-c", text: "Only banking systems" },
      { id: "q-5-d", text: "Personal email accounts" },
    ],
    correctOptionId: "q-5-b",
    explanation: "Cybersecurity defends state secrets, critical infrastructure, and military communications from intrusion and cyberattack.",
    sourceDoc: "Law on Cybersecurity 2018",
    sourcePage: 8,
  },
]

export function getQuestionsByTopic(topicId: string): QuizQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.topicId === topicId)
}

export function getQuestionsByChapter(chapterId: string): QuizQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.chapterId === chapterId)
}

export function getQuestionsByCourse(courseId: string): QuizQuestion[] {
  // imported lazily to avoid a circular dependency; chapters belong to courses
  return MOCK_QUESTIONS.filter((q) => q.courseId === courseId)
}

export function getAllQuestions(): QuizQuestion[] {
  return MOCK_QUESTIONS
}

export function pickRandomQuestions(pool: QuizQuestion[], count: number): QuizQuestion[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, pool.length))
}
