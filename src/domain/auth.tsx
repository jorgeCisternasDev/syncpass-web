import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { api, clearTokens, decodeSession, getToken, setTokens } from '../data/api'
import type { SessionUser } from '../data/api'

interface AuthContextValue {
  user: SessionUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  hasRole: (role: string) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readUser(): SessionUser | null {
  const token = getToken()
  if (!token) {
    return null
  }
  const user = decodeSession(token)
  if (!user) {
    clearTokens()
  }
  return user
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() => readUser())

  const login = useCallback(async (email: string, password: string) => {
    const tokens = await api.login(email, password)
    setTokens(tokens)
    setUser(decodeSession(tokens.accessToken))
  }, [])

  const logout = useCallback(async () => {
    // Lanza el logout remoto con el token actual y limpia la sesión local de inmediato.
    const pending = api.logout()
    clearTokens()
    setUser(null)
    await pending
  }, [])

  const hasRole = useCallback(
    (role: string) => Boolean(user?.roles?.includes(role)),
    [user],
  )

  const value = useMemo(() => ({ user, login, logout, hasRole }), [user, login, logout, hasRole])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
