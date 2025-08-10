import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { env } from '@/lib/env'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'student' | 'educator' | 'admin'
  school?: string
  gradeLevel?: string
  subject?: string
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: number
}

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

interface AuthActions {
  // Authentication actions
  login: (user: User, tokens: AuthTokens) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
  setTokens: (tokens: AuthTokens) => void
  clearTokens: () => void
  
  // Loading and error states
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
  
  // Token management
  refreshAccessToken: () => Promise<boolean>
  isTokenExpired: () => boolean
}

type AuthStore = AuthState & AuthActions

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      tokens: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Authentication actions
      login: (user: User, tokens: AuthTokens) => {
        set({
          user,
          tokens,
          isAuthenticated: true,
          error: null,
        })
      },

      logout: () => {
        set({
          user: null,
          tokens: null,
          isAuthenticated: false,
          error: null,
        })
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...userData },
          })
        }
      },

      setTokens: (tokens: AuthTokens) => {
        set({ tokens })
      },

      clearTokens: () => {
        set({ tokens: null })
      },

      // Loading and error states
      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setError: (error: string | null) => {
        set({ error })
      },

      clearError: () => {
        set({ error: null })
      },

      // Token management
      refreshAccessToken: async (): Promise<boolean> => {
        const { tokens } = get()
        if (!tokens?.refreshToken) {
          return false
        }

        try {
          set({ isLoading: true, error: null })

          const response = await fetch(`${env.apiBaseUrl}/auth/refresh`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              refreshToken: tokens.refreshToken,
            }),
          })

          if (!response.ok) {
            throw new Error('Failed to refresh token')
          }

          const newTokens: AuthTokens = await response.json()
          set({ tokens: newTokens })
          return true
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Token refresh failed' })
          return false
        } finally {
          set({ isLoading: false })
        }
      },

      isTokenExpired: (): boolean => {
        const { tokens } = get()
        if (!tokens?.expiresAt) {
          return true
        }
        // Add 5 minute buffer before expiration
        return Date.now() >= tokens.expiresAt - 5 * 60 * 1000
      },
    }),
    {
      name: env.authStorageKey,
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
