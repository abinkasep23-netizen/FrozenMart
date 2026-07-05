"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/utils/supabase/client"
import {
  login as supabaseLogin,
  register as supabaseRegister,
  logout as supabaseLogout,
} from "@/services/auth.service"
import { type User, type UserRole } from "@/types/user.types"

function mapSupabaseUser(user: any): User {
  const metadata = user.user_metadata ?? {}

  return {
    id: user.id,
    name: (metadata.name as string) ?? "",
    email: user.email ?? "",
    role: (metadata.role as UserRole) ?? "customer",
    phone: (metadata.phone as string | undefined) ?? undefined,
    createdAt: user.created_at ? new Date(user.created_at) : new Date(),
    updatedAt: user.last_sign_in_at
      ? new Date(user.last_sign_in_at)
      : new Date(),
  }
}

export function useAuth() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()

    async function loadUser() {
      const { data } = await supabase.auth.getUser()
      setUser(data.user ? mapSupabaseUser(data.user) : null)
      setIsLoading(false)
    }

    loadUser()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_, session) => {
        if (session?.user) {
          setUser(mapSupabaseUser(session.user))
        } else {
          setUser(null)
        }
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  async function login(email: string, password: string) {
    setIsLoading(true)
    setError(null)

    try {
      await supabaseLogin(email, password)
      const supabase = createClient()
      const { data } = await supabase.auth.getUser()
      setUser(data.user ? mapSupabaseUser(data.user) : null)
      router.push("/dashboard")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to login")
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  async function register(email: string, password: string, name: string) {
    setIsLoading(true)
    setError(null)

    try {
      await supabaseRegister(email, password, name)
      const supabase = createClient()
      const { data } = await supabase.auth.getUser()
      setUser(data.user ? mapSupabaseUser(data.user) : null)
      router.push("/dashboard")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to register")
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  async function logout() {
    setIsLoading(true)
    setError(null)

    try {
      await supabaseLogout()
      setUser(null)
      router.push("/login")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to logout")
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
  }
}
