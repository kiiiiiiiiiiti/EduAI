import { useCallback } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { authService, LoginRequest, RegisterRequest } from '@/services/authService'
import { useAppStore } from '@/stores/appStore'
import { ApiError } from '@/services/api'

export const useAuth = () => {
  const {
    user,
    tokens,
    isAuthenticated,
    isLoading,
    error,
    login: storeLogin,
    logout: storeLogout,
    updateUser: storeUpdateUser,
    setLoading,
    setError,
    clearError,
  } = useAuthStore()

  const { addNotification } = useAppStore()

  // Login function
  const login = useCallback(
    async (credentials: LoginRequest) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.login(credentials)
        
        if (response.success) {
          storeLogin(response.data.user, response.data.tokens)
          addNotification({
            type: 'success',
            title: 'Welcome back!',
            message: `Hello ${response.data.user.name}!`,
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Login failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Login failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Login Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [storeLogin, setLoading, setError, clearError, addNotification]
  )

  // Register function
  const register = useCallback(
    async (userData: RegisterRequest) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.register(userData)
        
        if (response.success) {
          storeLogin(response.data.user, response.data.tokens)
          addNotification({
            type: 'success',
            title: 'Account Created!',
            message: `Welcome to EduAI, ${response.data.user.name}!`,
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Registration failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Registration failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Registration Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [storeLogin, setLoading, setError, clearError, addNotification]
  )

  // Logout function
  const logout = useCallback(async () => {
    try {
      setLoading(true)
      
      // Call logout API if user is authenticated
      if (isAuthenticated && tokens?.accessToken) {
        await authService.logout()
      }
      
      storeLogout()
      addNotification({
        type: 'info',
        title: 'Logged Out',
        message: 'You have been successfully logged out.',
      })
    } catch (error) {
      // Even if API call fails, logout locally
      storeLogout()
      addNotification({
        type: 'warning',
        title: 'Logged Out',
        message: 'You have been logged out locally.',
      })
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, tokens, storeLogout, setLoading, addNotification])

  // Update profile function
  const updateProfile = useCallback(
    async (profileData: Partial<typeof user>) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.updateProfile(profileData)
        
        if (response.success) {
          storeUpdateUser(response.data)
          addNotification({
            type: 'success',
            title: 'Profile Updated',
            message: 'Your profile has been updated successfully.',
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Profile update failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Profile update failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Update Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [storeUpdateUser, setLoading, setError, clearError, addNotification]
  )

  // Change password function
  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.changePassword(currentPassword, newPassword)
        
        if (response.success) {
          addNotification({
            type: 'success',
            title: 'Password Changed',
            message: 'Your password has been changed successfully.',
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Password change failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Password change failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Password Change Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [setLoading, setError, clearError, addNotification]
  )

  // Request password reset
  const requestPasswordReset = useCallback(
    async (email: string) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.requestPasswordReset(email)
        
        if (response.success) {
          addNotification({
            type: 'success',
            title: 'Reset Email Sent',
            message: 'Password reset instructions have been sent to your email.',
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Password reset request failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Password reset request failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Reset Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [setLoading, setError, clearError, addNotification]
  )

  // Reset password with token
  const resetPassword = useCallback(
    async (token: string, newPassword: string) => {
      try {
        setLoading(true)
        clearError()

        const response = await authService.resetPassword(token, newPassword)
        
        if (response.success) {
          addNotification({
            type: 'success',
            title: 'Password Reset',
            message: 'Your password has been reset successfully. You can now login with your new password.',
          })
          return { success: true }
        } else {
          throw new Error(response.message || 'Password reset failed')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Password reset failed'
        setError(errorMessage)
        addNotification({
          type: 'error',
          title: 'Reset Failed',
          message: errorMessage,
        })
        return { success: false, error: errorMessage }
      } finally {
        setLoading(false)
      }
    },
    [setLoading, setError, clearError, addNotification]
  )

  // Check if user has specific role
  const hasRole = useCallback(
    (role: string | string[]) => {
      if (!user) return false
      const roles = Array.isArray(role) ? role : [role]
      return roles.includes(user.role)
    },
    [user]
  )

  // Check if user is student
  const isStudent = useCallback(() => hasRole('student'), [hasRole])

  // Check if user is educator
  const isEducator = useCallback(() => hasRole('educator'), [hasRole])

  // Check if user is admin
  const isAdmin = useCallback(() => hasRole('admin'), [hasRole])

  return {
    // State
    user,
    tokens,
    isAuthenticated,
    isLoading,
    error,
    
    // Actions
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    requestPasswordReset,
    resetPassword,
    clearError,
    
    // Role checks
    hasRole,
    isStudent,
    isEducator,
    isAdmin,
  }
}
