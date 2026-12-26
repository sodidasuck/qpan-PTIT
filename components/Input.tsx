"use strict"

import type { InputHTMLAttributes } from "react"

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ className, label, error, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700">{label}</label>
      )}
      <input
        className={`block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm
          text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-navy
          ${error ? "border-error" : "border-neutral-300"} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  )
}
