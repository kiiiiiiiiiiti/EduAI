import { apiService, ApiResponse } from './api'
import { User, AuthTokens } from '@/stores/authStore'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
  role: 'student' | 'educator'
  school?: string
  gradeLevel?: string
  subject?: string
}

export interface LoginResponse {
  user: User
  tokens: AuthTokens
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface RefreshTokenResponse {
  tokens: AuthTokens
}

export interface UpdateProfileRequest {
  name?: string
  avatar?: string
  school?: string
  gradeLevel?: string
  subject?: string
}

export const authService = {
  // Login user
  login: async (credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return apiService.post<LoginResponse>('/auth/login', credentials)
  },

  // Register user
  register: async (userData: RegisterRequest): Promise<ApiResponse<LoginResponse>> => {
    return apiService.post<LoginResponse>('/auth/register', userData)
  },

  // Refresh access token
  refreshToken: async (refreshToken: string): Promise<ApiResponse<RefreshTokenResponse>> => {
    return apiService.post<RefreshTokenResponse>('/auth/refresh', { refreshToken })
  },

  // Logout user
  logout: async (): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/logout')
  },

  // Get current user profile
  getProfile: async (): Promise<ApiResponse<User>> => {
    return apiService.get<User>('/auth/profile')
  },

  // Update user profile
  updateProfile: async (profileData: UpdateProfileRequest): Promise<ApiResponse<User>> => {
    return apiService.put<User>('/auth/profile', profileData)
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/change-password', {
      currentPassword,
      newPassword,
    })
  },

  // Request password reset
  requestPasswordReset: async (email: string): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/forgot-password', { email })
  },

  // Reset password with token
  resetPassword: async (token: string, newPassword: string): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/reset-password', {
      token,
      newPassword,
    })
  },

  // Verify email
  verifyEmail: async (token: string): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/verify-email', { token })
  },

  // Resend verification email
  resendVerification: async (): Promise<ApiResponse<void>> => {
    return apiService.post<void>('/auth/resend-verification')
  },

  // Google OAuth
  googleAuth: async (code: string): Promise<ApiResponse<LoginResponse>> => {
    return apiService.post<LoginResponse>('/auth/google', { code })
  },

  // Check if email exists
  checkEmail: async (email: string): Promise<ApiResponse<{ exists: boolean }>> => {
    return apiService.get<{ exists: boolean }>(`/auth/check-email?email=${encodeURIComponent(email)}`)
  },
}
