"use client"

import { AuthForm } from "@/components/auth/auth-form"
import { useAuth } from "@/hooks/useAuth"

export default function LoginPage() {
  const { login, isLoading, error } = useAuth()

  return (
    <AuthForm
      mode="login"
      onSubmit={async ({ email, password }) => {
        await login(email, password)
      }}
      isLoading={isLoading}
      error={error}
    />
  )
}
