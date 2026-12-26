"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  type User,
} from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"
import { getFirebase } from "@/lib/firebase"

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const firebase = getFirebase()
    if (!firebase) {
      setLoading(false)
      return
    }
    const unsubscribe = onAuthStateChanged(firebase.auth!, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const firebase = getFirebase()
    if (!firebase) throw new Error("Firebase chưa được cấu hình")
    try {
      await signInWithEmailAndPassword(firebase.auth!, email, password)
    } catch (err: any) {
      throw new Error("Firebase: " + (err.message || "đăng nhập thất bại"))
    }
  }

  const signUp = async (email: string, password: string, name: string) => {
    const firebase = getFirebase()
    if (!firebase) throw new Error("Firebase chưa được cấu hình")
    try {
      const cred = await createUserWithEmailAndPassword(firebase.auth!, email, password)
      const { db } = firebase
      if (db && cred.user) {
        await setDoc(doc(db, "users", cred.user.uid), {
          displayName: name,
          email: cred.user.email,
          role: "learner",
          createdAt: new Date(),
        })
      }
    } catch (err: any) {
      throw new Error("Firebase: " + (err.message || "đăng ký thất bại"))
    }
  }

  const signOut = async () => {
    const firebase = getFirebase()
    if (!firebase) throw new Error("Firebase chưa được cấu hình")
    await firebase.auth!.signOut()
  }

  const resetPassword = async (email: string) => {
    const firebase = getFirebase()
    if (!firebase) throw new Error("Firebase chưa được cấu hình")
    try {
      await sendPasswordResetEmail(firebase.auth!, email)
    } catch (err: any) {
      throw new Error("Firebase: " + (err.message || "đặt lại mật khẩu thất bại"))
    }
  }

  const value: AuthContextType = { user, loading, signIn, signUp, signOut, resetPassword }

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth phải được sử dụng bên trong AuthProvider")
  return context
}
