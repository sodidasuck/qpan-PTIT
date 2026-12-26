# Phase 1 — Architecture (National Defense & Security Learning Platform)

Status: deliverable only. No application code written yet. Do not proceed to Phase 2 without approval.

## Scope decision (what this phase covers and skips)

Covers: stack, system architecture, database schema, Firebase architecture, auth architecture, content ingestion, data sync, security, folder structure.

Skipped (deferred, not designed here): design system (Phase 2), UI components, flashcard/quiz/progress features (Phases 4–6), content import implementation (Phase 7), tests (Phase 8). Every item named in the brief is assigned to a phase; nothing is invented "for later."

## Recommended technology stack

| Layer | Choice | Why |
|---|---|---|
| Frontend framework | Next.js (App Router), TypeScript | Single repo for pages + API routes; minimal new dependencies; Vercel-adjacent hosting optional but not required |
| Styling | Tailwind CSS | Design-system tokens live in `tailwind.config.ts` (Phase 2) |
| State | React Context + `useSWR` or plain `fetch` | No extra state library unless Phase 4+ proves it necessary |
| Auth / database / storage | Firebase (Auth, Firestore, Storage) | Mandatory per brief; free tier covers early development |
| PDF/DOCX/DOC/TXT parsing | `pdf-parse` + `mammoth` | Installed only in Phase 7, never hardcoded |
| E2E testing | Playwright | Already an installed skill; Phase 8 |
| Firebase emulator | `firebase-tools` | Local Auth/Firestore/Storage without network; dev-only dependency |

Hosting: deploy-agnostic. Next.js output can target Vercel, Firebase Hosting, or a self-hosted Node server. Decision deferred until credentials arrive.

## System architecture

```
Browser (Next.js App Router)
  ├── UI layer (pages/components) — Phase 2+
  ├── Auth layer (Firebase Auth client SDK)
  ├── Data layer (Firestore client SDK, offline persistence enabled)
  └── File layer (Firebase Storage for uploads)
```

Server side: Firebase handles auth, database, storage; no custom backend API is required for Phases 1–6. Any server logic that Phase 7 content-validation needs goes in Next.js API routes or Firebase Functions (deferred decision).

Data flow: client → Firebase SDK → Firestore/Auth/Storage. Offline writes queue locally and sync on reconnect (Firestore persistence).

## Database schema (Firestore)

All collections are user-scoped unless marked global. Document IDs: `userId` for users, auto-ID for everything else.

**Global course data (read-only for users, writable by admins via future content tooling):**

- `courses/{courseId}`: `{ title, code, order, createdAt, updatedAt }`
- `chapters/{chapterId}`: `{ courseId, title, order, createdAt }`
- `topics/{topicId}`: `{ chapterId, title, order, createdAt }`

**User-specific data:**

- `users/{userId}`: `{ email, displayName, photoURL, role ('learner'|'admin'), createdAt, updatedAt }`
- `flashcards/{cardId}`: `{ userId, courseId, chapterId?, topicId?, question, answer, sourceDoc?, sourcePage?, status ('known'|'unknown'|'unsure'), reviewedAt, nextReviewAt?, createdAt }`
- `quizSessions/{sessionId}`: `{ userId, courseId, topicId?, questionCount, score, answers[], startedAt, completedAt }`
- `quizAnswers/{answerId}` (or embedded in quizSessions): `{ questionId, selectedOption, isCorrect, confidence ('correct'|'incorrect'|'unsure'), explanationShown }` — keep `isCorrect` (objective) and `confidence` (subjective) separate per brief
- `learningProgress/{userId}`: `{ totalStudied, correct, incorrect, unsure, notStudied, accuracyByTopic{}, accuracyByChapter{}, updatedAt }`
- `reviewItems/{itemId}`: `{ userId, cardId|questionId, type ('flashcard'|'quiz'), priority ('unsure'|'incorrect'), nextReviewAt, createdAt }`

Relationships: user → progress/reviewItems/cards/sessions (1:N); course → chapters → topics (global hierarchy); cards/sessions reference course/chapter/topic where applicable.

Distinction: global entities (courses/chapters/topics/questions bank) are identical for every user; user entities (cards with personal status, quiz sessions, progress, review items) are isolated per `userId` via Firestore security rules.

## Firebase architecture

- **Firebase Auth**: email/password registration, login, logout, password reset, persistent sessions (client SDK manages ID token refresh).
- **Firestore**: primary database with offline persistence; security rules enforce user isolation.
- **Firebase Storage**: study-material uploads (PDF/DOCX/DOC/TXT), stored under `uploads/{userId}/`, file metadata (name, size, content type, source page refs) recorded in Firestore.
- **Emulator suite**: local Auth + Firestore + Storage for development without consuming quota or touching real accounts.

Projects: one Firebase project with dev/staging/prod environments configured via environment variables, never hardcoded credentials.

## Authentication architecture

- Providers: email/password only initially (social providers deferred — not requested).
- Client: `firebase/auth` SDK with `onAuthStateChanged` guarding protected routes.
- Route protection: Next.js middleware redirects unauthenticated users to `/login`; public routes: `/`, `/login`, `/register`, `/forgot-password`.
- Session persistence: handled by Firebase SDK (IndexedDB/localStorage); no custom token storage.
- User profile: created in `users/{userId}` on registration via Firestore write (or Auth trigger if needed later).

## Content ingestion architecture (Phase 7 target)

- Upload: user selects file → Firebase Storage → Firestore document `studyMaterials/{id}` with `{ userId, fileName, storagePath, size, mimeType, status ('uploaded'|'parsing'|'parsed'|'flagged'|'rejected'), parsedAt }`.
- Parsing (server side, Phase 7): PDF via `pdf-parse`, DOCX/DOC via `mammoth`, TXT via `fs.readFile`. Extraction preserves original terminology, figures, dates, classifications; output is raw text with page/section markers where available.
- Chapter/topic identification: heuristics on heading structure; flagged for human review if ambiguous.
- Generation: AI-assisted draft flashcards/MCQs from extracted text, each with source trace (document name, chapter, page). Never auto-publish.
- Validation: human review screen before content enters the question bank; generated vs. extracted content flagged separately.
- Constraint honored: no knowledge invented outside uploaded documents; ambiguous/contradictory content flagged, not silently resolved.

## Data synchronization strategy

- Primary: Firestore offline persistence — reads/writes work offline, sync automatically on reconnect.
- Auth state persists across browser restarts via Firebase SDK.
- Cross-device: same userId reads identical Firestore documents; no custom sync service needed.
- Conflict resolution: Firestore last-write-wins per document; user-specific progress documents are single-writer (that user), so conflicts are unlikely. Review items use `updatedAt` timestamps for ordering.

## Security architecture

- **Auth**: Firebase Auth manages credentials; app never sees raw passwords.
- **Firestore rules** (to be written in Phase 3):
  - Users can read/write only their own `users/{userId}`, `learningProgress/{userId}`, their own flashcards/quizSessions/reviewItems.
  - Global collections (courses/chapters/topics) are readable by authenticated users, writable only by `role == 'admin'`.
  - Uploads readable/writable only by owning user; file type/size validated before storage.
- **Client-side answers**: correct answers for quizzes are validated server-side (Firestore/security rules or a callable function) — correct answers are never embedded in client-side quiz data where a user could extract them.
- **Secrets**: Firebase config values in `.env.local`, never committed; `.env.example` with placeholders checked in.
- **Input validation**: file type/size limits on upload; text length limits on user-generated content; all writes validated in Firestore rules.

## Project folder structure

```
qpan/
├── .env.example                # Firebase config placeholders (never real values)
├── .gitignore
├── next.config.js
├── tailwind.config.ts          # Phase 2 design tokens
├── tsconfig.json
├── package.json
├── firebase.json               # emulator + hosting config (Phase 3+)
├── firestore.rules             # Phase 3 security rules
├── storage.rules               # Phase 3 security rules
├── README.md
├── ARCHITECTURE.md             # this document
├── app/                        # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx                # landing / dashboard redirect
│   ├── login/, register/, forgot-password/
│   ├── dashboard/              # Phase 6
│   ├── flashcards/             # Phase 4
│   ├── quiz/                   # Phase 5
│   └── api/                    # Phase 7 server logic if needed
├── components/                 # shared UI (Phase 2+)
├── lib/
│   ├── firebase.ts             # Firebase client SDK singleton
│   └── firestore.ts            # typed collection helpers (optional, minimal)
├── types/                      # TypeScript domain types
├── public/
└── tests/                      # Phase 8 Playwright tests
```

## Immediate next step

This is the Phase 1 completion report. Awaiting explicit approval before Phase 2 (Design System).
