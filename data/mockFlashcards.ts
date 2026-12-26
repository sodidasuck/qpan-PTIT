export type CardStatus = "known" | "unknown" | "unsure";

export interface Flashcard {
  id: string;
  courseId: string;
  chapterId?: string;
  topicId?: string;
  question: string;
  answer: string;
  sourceDoc?: string;
  sourcePage?: number;
  status?: CardStatus;
  reviewedAt?: string;
  nextReviewAt?: string;
  createdAt: string;
}

export interface Topic {
  id: string;
  chapterId: string;
  title: string;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  order: number;
}

export const COURSES: Course[] = [
  { id: "nat-def-1", title: "National Defense & Security Education", code: "QPAN-101", order: 1 },
];

export const CHAPTERS: Chapter[] = [
  { id: "ch-1", courseId: "nat-def-1", title: "Foundations of National Defense", order: 1 },
  { id: "ch-2", courseId: "nat-def-1", title: "Security Policy & Strategy", order: 2 },
];

export const TOPICS: Topic[] = [
  { id: "topic-1", chapterId: "ch-1", title: "Constitutional Basis of Defense" },
  { id: "topic-2", chapterId: "ch-1", title: "Armed Forces Organization" },
  { id: "topic-3", chapterId: "ch-2", title: "National Security Strategy" },
  { id: "topic-4", chapterId: "ch-2", title: "Cybersecurity & Information Warfare" },
];

export const MOCK_FLASHCARDS: Flashcard[] = [
  {
    id: "card-1",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-1",
    question: "What is the constitutional basis of national defense in Vietnam?",
    answer: "National defense is based on the Constitution of the Socialist Republic of Vietnam, which defines the people's armed forces and the duty of all citizens to defend the Fatherland.",
    sourceDoc: "Constitution of the Socialist Republic of Vietnam 2013",
    sourcePage: 45,
    status: "known",
    reviewedAt: "2026-12-20T10:00:00Z",
    createdAt: "2026-12-01T08:00:00Z",
  },
  {
    id: "card-2",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-1",
    question: "Who is the supreme commander of the Vietnam People's Armed Forces?",
    answer: "The President of the Socialist Republic of Vietnam is the supreme commander of the Vietnam People's Armed Forces and Chairman of the National Defense and Security Council.",
    sourceDoc: "Constitution of the Socialist Republic of Vietnam 2013",
    sourcePage: 47,
    status: "unknown",
    reviewedAt: "2026-12-19T14:30:00Z",
    createdAt: "2026-12-01T08:00:00Z",
  },
  {
    id: "card-3",
    courseId: "nat-def-1",
    chapterId: "ch-1",
    topicId: "topic-2",
    question: "What are the main components of the Vietnam People's Armed Forces?",
    answer: "The Vietnam People's Armed Forces include the Vietnam People's Army, Vietnam People's Public Security, Civil Defense Force, and Militia and Self-Defense Force.",
    sourceDoc: "Law on National Defense 2018",
    sourcePage: 12,
    status: "unsure",
    reviewedAt: "2026-12-18T09:15:00Z",
    createdAt: "2026-12-01T08:00:00Z",
  },
  {
    id: "card-4",
    courseId: "nat-def-1",
    chapterId: "ch-2",
    topicId: "topic-3",
    question: "What are the pillars of Vietnam's national security strategy?",
    answer: "Vietnam's national security strategy rests on political security, national defense security, economic security, social security, information security, and environmental security.",
    sourceDoc: "National Security Strategy 2021-2030",
    sourcePage: 23,
    status: "known",
    reviewedAt: "2026-12-15T11:00:00Z",
    createdAt: "2026-12-01T08:00:00Z",
  },
  {
    id: "card-5",
    courseId: "nat-def-1",
    chapterId: "ch-2",
    topicId: "topic-4",
    question: "Why is cybersecurity considered part of national security?",
    answer: "Cybersecurity protects state secrets, critical infrastructure, and military communications from foreign intrusion and cyberattacks, which directly affect national defense capability.",
    sourceDoc: "Law on Cybersecurity 2018",
    sourcePage: 8,
    status: undefined,
    createdAt: "2026-12-01T08:00:00Z",
  },
];

export function getFlashcardsByTopic(topicId: string): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.topicId === topicId);
}

export function getFlashcardsByChapter(chapterId: string): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.chapterId === chapterId);
}

export function getFlashcardsByCourse(courseId: string): Flashcard[] {
  const chapterIds = CHAPTERS.filter((c) => c.courseId === courseId).map((c) => c.id);
  return MOCK_FLASHCARDS.filter((c) => chapterIds.includes(c.chapterId!));
}

export function getReviewQueue(): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.status === "unsure" || c.status === "unknown");
}

export function getStudyStats(): { studied: number; correct: number; incorrect: number; unsure: number; notStudied: number } {
  const studied = MOCK_FLASHCARDS.filter((c) => c.status).length;
  const correct = MOCK_FLASHCARDS.filter((c) => c.status === "known").length;
  const incorrect = MOCK_FLASHCARDS.filter((c) => c.status === "unknown").length;
  const unsure = MOCK_FLASHCARDS.filter((c) => c.status === "unsure").length;
  return { studied, correct, incorrect, unsure, notStudied: MOCK_FLASHCARDS.length - studied };
}
