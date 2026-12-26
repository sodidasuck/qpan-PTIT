import { NextResponse } from "next/server"
import { getServerFirebase } from "@/lib/firebase.server"
import { doc as firestoreDoc, getDoc } from "firebase/firestore"
import { ref, getBytes } from "firebase/storage"
import { PDFParse } from "pdf-parse"
import mammoth from "mammoth"

type ExtractedSection = {
  heading: string
  text: string
  page?: number
}

function identifySections(text: string): ExtractedSection[] {
  const lines = text.split(/\r?\n/)
  const sections: ExtractedSection[] = []
  let current: ExtractedSection | null = null

  const isHeading = (line: string) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.length > 80) return false
    // numbered headings (1.1, Chapter 1, etc.) or short all-caps lines
    return /^(\d+(\.\d+)*\s|Chapter|Chương|Mục|Tópic)\b/i.test(trimmed) || /^[A-ZÁÀẢÃẠÂẦẨẪẬĂẰẮẲẴẶĐÉÈẺẼẸÊỀẾỂỄỆÍÌỈỊÐÓÒỎÕÔỒỐỔỖỘƠỜỚỞỠỢÚÙỦÕƯỨỪỬỮỰÝỲỶỴ\s]+$/.test(trimmed)
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    if (isHeading(line)) {
      if (current) sections.push(current)
      current = { heading: line, text: "", page: undefined }
    } else if (current) {
      current.text += (current.text ? " " : "") + line
    }
  }
  if (current) sections.push(current)
  if (sections.length === 0 && text.trim()) {
    sections.push({ heading: "Untitled section", text: text.trim() })
  }
  return sections
}

function draftFlashcards(sections: ExtractedSection[]) {
  const cards: Array<{ question: string; answer: string; aiGenerated: boolean }> = []
  for (const section of sections) {
    const sentences = section.text.match(/[^.!?]+[.!?]+/g) || [section.text]
    for (const s of sentences) {
      const trimmed = s.trim()
      if (trimmed.length < 20) continue
      if (/\?$/.test(trimmed)) {
        cards.push({ question: trimmed, answer: "See source document.", aiGenerated: true })
      } else if (trimmed.length > 40 && trimmed.length < 200) {
        cards.push({ question: `What does the document state about: ${trimmed.slice(0, 60)}…`, answer: trimmed, aiGenerated: true })
      }
    }
  }
  return cards.slice(0, 10)
}

function draftMCQs(sections: ExtractedSection[]) {
  const mcqs: Array<{ question: string; options: string[]; correctAnswer: string; aiGenerated: boolean }> = []
  const keyTerms = new Set<string>()
  for (const section of sections) {
    const words = section.text.match(/\b[A-ZÁÀẢÃẠÂẦẨẪẬĂẰẮẲẴẶĐÉÈẺẼẸÊỀẾỂỄỆÍÌỈỊÐÓÒỎÕÔỒỐỔỖỘƠỜỚỞỠỢÚÙỦÕƯỨỪỬỮỰÝỲỶỴ][a-záàảãạâầẩẫậăằắẳẵặđéèẻẽẹêềếểễệíìỉịðóòỏõôồốổỗộơờớởỡợúùủũưừửữựýỳỷỵ]{3,}/g) || []
    words.slice(0, 3).forEach((w) => keyTerms.add(w))
  }
  const terms = Array.from(keyTerms)
  for (let i = 0; i < Math.min(terms.length, 5); i++) {
    const term = terms[i]
    const others = terms.filter((t) => t !== term).slice(0, 3)
    mcqs.push({
      question: `According to the document, what does "${term}" refer to?`,
      options: [term, ...others],
      correctAnswer: term,
      aiGenerated: true,
    })
  }
  return mcqs
}

export async function POST(req: Request) {
  const firebase = getServerFirebase()
  if (!firebase) {
    return NextResponse.json({ error: "Firebase is not configured" }, { status: 500 })
  }
  const { db, storage } = firebase

  const { materialId } = (await req.json()) as { materialId?: string }
  if (!materialId) {
    return NextResponse.json({ error: "materialId is required" }, { status: 400 })
  }

  const materialDoc = await getDoc(firestoreDoc(db, "studyMaterials", materialId))
  if (!materialDoc.exists()) {
    return NextResponse.json({ error: "Material not found" }, { status: 404 })
  }
  const material = materialDoc.data()

  try {
    const storageRef = ref(storage, material.storagePath)
    const bytes = await getBytes(storageRef)
    const buffer = Buffer.from(bytes)

    let text = ""
    let pages = 0
    const mime = material.mimeType

    if (mime === "application/pdf") {
      const parser = new PDFParse({ data: buffer })
      const result = await parser.getText()
      text = result.text || ""
      pages = result.total || 0
    } else if (mime.includes("wordprocessingml.document") || mime === "application/msword") {
      const result = await mammoth.extractRawText({ buffer })
      text = result.value
    } else if (mime === "text/plain") {
      text = buffer.toString("utf-8")
    } else {
      return NextResponse.json({ error: "Unsupported mime type" }, { status: 400 })
    }

    const sections = identifySections(text)
    const flashcards = draftFlashcards(sections)
    const mcqs = draftMCQs(sections)

    return NextResponse.json({
      materialId,
      fileName: material.fileName,
      pages,
      characterCount: text.length,
      sections,
      draftFlashcards: flashcards,
      draftMCQs: mcqs,
      flagged: sections.length === 0, // ambiguous if no structure detected
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Parse failed" }, { status: 500 })
  }
}
