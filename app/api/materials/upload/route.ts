import { NextResponse } from "next/server"
import { getServerFirebase } from "@/lib/firebase.server"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

export async function POST(req: Request) {
  const firebase = getServerFirebase()
  if (!firebase) {
    return NextResponse.json({ error: "Firebase is not configured" }, { status: 500 })
  }

  const { storage, db } = firebase
  const formData = await req.formData()
  const file = formData.get("file") as File | null
  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword", "text/plain"]
  if (!allowed.includes(file.type)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 })
  }

  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  const userId = formData.get("userId") as string || "anonymous"
  const storagePath = `uploads/${userId}/${Date.now()}-${file.name.replace(/\s+/g, "_")}`

  try {
    const storageRef = ref(storage, storagePath)
    await uploadBytes(storageRef, buffer, { contentType: file.type })
    const downloadUrl = await getDownloadURL(storageRef)

    const docRef = await addDoc(collection(db, "studyMaterials"), {
      userId,
      fileName: file.name,
      storagePath,
      downloadUrl,
      size: file.size,
      mimeType: file.type,
      status: "uploaded",
      createdAt: serverTimestamp(),
    })

    return NextResponse.json({
      id: docRef.id,
      fileName: file.name,
      status: "uploaded",
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Upload failed" }, { status: 500 })
  }
}
