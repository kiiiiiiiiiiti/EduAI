import { env } from './env'

// Input sanitization
export const sanitizeInput = (input: string): string => {
  if (typeof input !== 'string') return ''
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .replace(/data:/gi, '') // Remove data: protocol
}

// Email validation with additional security checks
export const validateEmail = (email: string): boolean => {
  if (!email || typeof email !== 'string') return false
  
  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return false
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /javascript:/i,
    /data:/i,
    /vbscript:/i,
    /on\w+=/i,
    /<script/i,
    /<iframe/i,
    /<object/i,
    /<embed/i,
  ]
  
  return !suspiciousPatterns.some(pattern => pattern.test(email))
}

// Password strength validation
export const validatePasswordStrength = (password: string): {
  isValid: boolean
  score: number
  feedback: string[]
} => {
  const feedback: string[] = []
  let score = 0
  
  if (!password || password.length < 8) {
    feedback.push('Password must be at least 8 characters long')
    return { isValid: false, score: 0, feedback }
  }
  
  // Length check
  if (password.length >= 12) score += 2
  else if (password.length >= 8) score += 1
  
  // Character variety checks
  if (/[a-z]/.test(password)) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  
  // Common password check
  const commonPasswords = [
    'password', '123456', '123456789', 'qwerty', 'abc123',
    'password123', 'admin', 'letmein', 'welcome', 'monkey'
  ]
  
  if (commonPasswords.includes(password.toLowerCase())) {
    feedback.push('This password is too common')
    score = Math.max(0, score - 2)
  }
  
  // Sequential characters check
  if (/(.)\1{2,}/.test(password)) {
    feedback.push('Avoid repeating characters')
    score = Math.max(0, score - 1)
  }
  
  // Provide feedback based on score
  if (score < 3) {
    feedback.push('Password is too weak')
  } else if (score < 4) {
    feedback.push('Password could be stronger')
  }
  
  return {
    isValid: score >= 3,
    score: Math.min(5, score),
    feedback
  }
}

// CSRF token generation and validation
export class CSRFProtection {
  private static readonly TOKEN_LENGTH = 32
  private static readonly TOKEN_EXPIRY = 24 * 60 * 60 * 1000 // 24 hours
  
  static generateToken(): string {
    const array = new Uint8Array(this.TOKEN_LENGTH)
    crypto.getRandomValues(array)
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
  }
  
  static validateToken(token: string, storedToken: string): boolean {
    if (!token || !storedToken) return false
    return token === storedToken
  }
  
  static getTokenFromStorage(): string | null {
    try {
      const tokenData = localStorage.getItem('csrf_token')
      if (!tokenData) return null
      
      const { token, expiry } = JSON.parse(tokenData)
      if (Date.now() > expiry) {
        localStorage.removeItem('csrf_token')
        return null
      }
      
      return token
    } catch {
      return null
    }
  }
  
  static storeToken(token: string): void {
    const tokenData = {
      token,
      expiry: Date.now() + this.TOKEN_EXPIRY
    }
    localStorage.setItem('csrf_token', JSON.stringify(tokenData))
  }
  
  static getOrCreateToken(): string {
    let token = this.getTokenFromStorage()
    if (!token) {
      token = this.generateToken()
      this.storeToken(token)
    }
    return token
  }
}

// Rate limiting utilities
export class RateLimiter {
  private static readonly attempts = new Map<string, { count: number; resetTime: number }>()
  private static readonly maxAttempts = 5
  private static readonly windowMs = 15 * 60 * 1000 // 15 minutes
  
  static isRateLimited(key: string): boolean {
    const now = Date.now()
    const attempt = this.attempts.get(key)
    
    if (!attempt) {
      this.attempts.set(key, { count: 1, resetTime: now + this.windowMs })
      return false
    }
    
    if (now > attempt.resetTime) {
      this.attempts.set(key, { count: 1, resetTime: now + this.windowMs })
      return false
    }
    
    if (attempt.count >= this.maxAttempts) {
      return true
    }
    
    attempt.count++
    return false
  }
  
  static recordAttempt(key: string): void {
    const now = Date.now()
    const attempt = this.attempts.get(key)
    
    if (!attempt) {
      this.attempts.set(key, { count: 1, resetTime: now + this.windowMs })
    } else if (now > attempt.resetTime) {
      this.attempts.set(key, { count: 1, resetTime: now + this.windowMs })
    } else {
      attempt.count++
    }
  }
  
  static getRemainingAttempts(key: string): number {
    const attempt = this.attempts.get(key)
    if (!attempt) return this.maxAttempts
    
    const now = Date.now()
    if (now > attempt.resetTime) return this.maxAttempts
    
    return Math.max(0, this.maxAttempts - attempt.count)
  }
  
  static getResetTime(key: string): number | null {
    const attempt = this.attempts.get(key)
    return attempt ? attempt.resetTime : null
  }
  
  static clear(key: string): void {
    this.attempts.delete(key)
  }
}

// XSS protection
export const escapeHtml = (text: string): string => {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

export const unescapeHtml = (text: string): string => {
  const div = document.createElement('div')
  div.innerHTML = text
  return div.textContent || ''
}

// Content Security Policy utilities
export const generateCSP = (): string => {
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ]
  
  return csp.join('; ')
}

// Secure cookie utilities
export const setSecureCookie = (name: string, value: string, options: {
  maxAge?: number
  path?: string
  domain?: string
  secure?: boolean
  sameSite?: 'strict' | 'lax' | 'none'
} = {}): void => {
  const {
    maxAge = 24 * 60 * 60, // 24 hours
    path = '/',
    domain,
    secure = env.appEnv === 'production',
    sameSite = 'strict'
  } = options
  
  let cookie = `${name}=${encodeURIComponent(value)}`
  cookie += `; Max-Age=${maxAge}`
  cookie += `; Path=${path}`
  
  if (domain) cookie += `; Domain=${domain}`
  if (secure) cookie += '; Secure'
  cookie += `; SameSite=${sameSite}`
  
  document.cookie = cookie
}

export const getSecureCookie = (name: string): string | null => {
  const cookies = document.cookie.split(';')
  for (const cookie of cookies) {
    const [cookieName, cookieValue] = cookie.trim().split('=')
    if (cookieName === name) {
      return decodeURIComponent(cookieValue)
    }
  }
  return null
}

export const deleteSecureCookie = (name: string, path = '/'): void => {
  setSecureCookie(name, '', { maxAge: -1, path })
}

// Request validation
export const validateRequest = (data: any, schema: any): { isValid: boolean; errors: string[] } => {
  try {
    schema.parse(data)
    return { isValid: true, errors: [] }
  } catch (error: any) {
    if (error.errors) {
      return {
        isValid: false,
        errors: error.errors.map((err: any) => err.message)
      }
    }
    return { isValid: false, errors: ['Invalid request data'] }
  }
}

// File upload security
export const validateFileUpload = (file: File, options: {
  maxSize?: number
  allowedTypes?: string[]
  allowedExtensions?: string[]
} = {}): { isValid: boolean; error?: string } => {
  const {
    maxSize = 10 * 1024 * 1024, // 10MB
    allowedTypes = [],
    allowedExtensions = []
  } = options
  
  // Check file size
  if (file.size > maxSize) {
    return { isValid: false, error: 'File size exceeds maximum allowed size' }
  }
  
  // Check MIME type
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return { isValid: false, error: 'File type not allowed' }
  }
  
  // Check file extension
  if (allowedExtensions.length > 0) {
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!extension || !allowedExtensions.includes(extension)) {
      return { isValid: false, error: 'File extension not allowed' }
    }
  }
  
  // Check for potentially dangerous file types
  const dangerousTypes = [
    'application/x-executable',
    'application/x-msdownload',
    'application/x-msi',
    'application/x-msdos-program',
    'application/x-msdos-windows',
    'application/x-msi',
    'application/x-msi-installer',
    'application/x-msi-installer',
    'application/x-msi-installer',
    'application/x-msi-installer',
  ]
  
  if (dangerousTypes.includes(file.type)) {
    return { isValid: false, error: 'File type not allowed for security reasons' }
  }
  
  return { isValid: true }
}
