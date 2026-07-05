"use client"

import { AuthForm } from "@/components/auth/auth-form"
import { useAuth } from "@/hooks/useAuth"

export default function RegisterPage() {
  const { register, isLoading, error } = useAuth()

  return (
    <AuthForm
      mode="register"
      onSubmit={async ({ name, email, password }) => {
        await register(email, password, name ?? "")
      }}
      isLoading={isLoading}
      error={error}
    />
  )
}
