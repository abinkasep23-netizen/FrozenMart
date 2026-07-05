"use client"

import Link from "next/link"
import { FormEvent, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export type AuthMode = "login" | "register"

interface AuthFormProps {
  mode: AuthMode
  onSubmit: (values: {
    name?: string
    email: string
    password: string
  }) => Promise<void> | void
  isLoading: boolean
  error?: string | null
}

export function AuthForm({ mode, onSubmit, isLoading, error }: AuthFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)

  const title = mode === "login" ? "Masuk" : "Daftar"
  const submitLabel = mode === "login" ? "Masuk" : "Daftar"
  const helperText =
    mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"
  const helperLinkHref = mode === "login" ? "/register" : "/login"
  const helperLinkLabel = mode === "login" ? "Daftar di sini" : "Masuk di sini"

  const isValid = useMemo(() => {
    if (mode === "register" && name.trim().length < 2) {
      return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return false
    }

    return password.length >= 6
  }, [email, mode, name, password])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidationError(null)

    if (!isValid) {
      setValidationError(
        mode === "register"
          ? "Nama minimal 2 karakter, email valid, dan password minimal 6 karakter."
          : "Email valid dan password minimal 6 karakter."
      )
      return
    }

    await onSubmit({
      name: mode === "register" ? name.trim() : undefined,
      email,
      password,
    })
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-slate-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <h1 className="mb-8 text-2xl font-semibold text-slate-900">{title}</h1>

        {mode === "register" ? (
          <label className="mb-4 block text-sm font-medium text-slate-700">
            Nama
            <Input
              className="mt-2"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nama lengkap"
              required
            />
          </label>
        ) : null}

        <label className="mb-4 block text-sm font-medium text-slate-700">
          Email
          <Input
            className="mt-2"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="mb-6 block text-sm font-medium text-slate-700">
          Password
          <Input
            className="mt-2"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimal 6 karakter"
            required
          />
        </label>

        {validationError || error ? (
          <p className="mb-4 text-sm text-red-600">
            {validationError ?? error}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? `${title}...` : submitLabel}
        </Button>

        <p className="mt-4 text-center text-sm text-slate-600">
          {helperText}{" "}
          <Link
            className="font-medium text-sky-600 underline"
            href={helperLinkHref}
          >
            {helperLinkLabel}
          </Link>
        </p>
      </form>
    </main>
  )
}
