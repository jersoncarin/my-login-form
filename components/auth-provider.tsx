'use client'

import type React from 'react'

import { createContext, useContext, useEffect, useState } from 'react'
import { authUtils, type User } from '@/lib/auth'

interface AuthContextType {
  user: Omit<User, 'password'> | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<Omit<User, 'password'>>
  signup: (
    email: string,
    password: string,
    name: string
  ) => Promise<Omit<User, 'password'>>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Omit<User, 'password'> | null>(null)

  useEffect(() => {
    // Check for existing user on mount
    const currentUser = authUtils.getCurrentUser()
    setUser(currentUser)

    // Listen for storage changes (for multi-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'auth_user') {
        const newUser = e.newValue ? JSON.parse(e.newValue) : null
        setUser(newUser)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const login = async (email: string, password: string) => {
    const user = await authUtils.login(email, password)
    setUser(user)
    return user
  }

  const signup = async (email: string, password: string, name: string) => {
    const user = await authUtils.signup(email, password, name)
    setUser(user)
    return user
  }

  const logout = () => {
    authUtils.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }

  return context
}
