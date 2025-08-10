import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { env } from '@/lib/env'
import { useAuthStore } from '@/stores/authStore'

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const { tokens } = useAuthStore.getState()
    
    // Add auth token to requests
    if (tokens?.accessToken) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${tokens.accessToken}`,
      }
    }
    
    // Add request ID for tracking
    config.headers = {
      ...config.headers,
      'X-Request-ID': Math.random().toString(36).substr(2, 9),
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config
    
    // Handle 401 errors and token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      
      const { refreshAccessToken, logout } = useAuthStore.getState()
      const success = await refreshAccessToken()
      
      if (success) {
        const { tokens } = useAuthStore.getState()
        if (tokens?.accessToken) {
          originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`
          return api(originalRequest)
        }
      } else {
        // Refresh failed, logout user
        logout()
        window.location.href = '/login'
      }
    }
    
    return Promise.reject(error)
  }
)

// API response wrapper
export interface ApiResponse<T = any> {
  data: T
  message: string
  success: boolean
  errors?: string[]
}

// API error wrapper
export interface ApiError {
  message: string
  status: number
  errors?: Record<string, string[]>
}

// Generic API methods
export const apiService = {
  // GET request
  get: async <T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    try {
      const response = await api.get<ApiResponse<T>>(url, config)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  // POST request
  post: async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    try {
      const response = await api.post<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  // PUT request
  put: async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    try {
      const response = await api.put<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  // PATCH request
  patch: async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    try {
      const response = await api.patch<ApiResponse<T>>(url, data, config)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  // DELETE request
  delete: async <T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> => {
    try {
      const response = await api.delete<ApiResponse<T>>(url, config)
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },

  // File upload
  upload: async <T>(url: string, file: File, onProgress?: (progress: number) => void): Promise<ApiResponse<T>> => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await api.post<ApiResponse<T>>(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
            onProgress(progress)
          }
        },
      })
      return response.data
    } catch (error) {
      throw handleApiError(error)
    }
  },
}

// Error handler
const handleApiError = (error: any): ApiError => {
  if (axios.isAxiosError(error)) {
    const response = error.response
    const data = response?.data
    
    return {
      message: data?.message || error.message || 'An error occurred',
      status: response?.status || 500,
      errors: data?.errors,
    }
  }
  
  return {
    message: error.message || 'An unexpected error occurred',
    status: 500,
  }
}

export default api
