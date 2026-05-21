'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  getSession,
  loginUser,
  logoutUser,
  registerUser,
} from '@/lib/auth/client'
import type { AuthSession, LoginInput, RegisterInput } from '@/lib/auth/types'

type AuthContextValue = {
  user: AuthSession | null
  loading: boolean
  register: (input: RegisterInput) => Promise<{ ok: true } | { ok: false; error: string }>
  login: (input: LoginInput) => Promise<{ ok: true } | { ok: false; error: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setUser(getSession())
    setLoading(false)
  }, [])

  const register = useCallback(async (input: RegisterInput) => {
    const result = await registerUser(input)
    if ('error' in result) {
      return { ok: false as const, error: result.error }
    }
    setUser(result.session)
    return { ok: true as const }
  }, [])

  const login = useCallback(async (input: LoginInput) => {
    const result = await loginUser(input)
    if ('error' in result) {
      return { ok: false as const, error: result.error }
    }
    setUser(result.session)
    return { ok: true as const }
  }, [])

  const logout = useCallback(() => {
    logoutUser()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, loading, register, login, logout }),
    [user, loading, register, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return ctx
}
