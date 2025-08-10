interface EnvironmentConfig {
  // Application
  appName: string
  appVersion: string
  appEnv: 'development' | 'production' | 'test'
  
  // API Configuration
  apiBaseUrl: string
  apiTimeout: number
  
  // Authentication
  authStorageKey: string
  authRefreshKey: string
  
  // External Services
  openaiApiKey: string
  googleClientId: string
  googleClientSecret: string
  
  // Analytics
  googleAnalyticsId: string
  mixpanelToken: string
  
  // Feature Flags
  enableAnalytics: boolean
  enableChat: boolean
  enableVideoCalls: boolean
  enableOfflineMode: boolean
  
  // Development
  enableMockApi: boolean
  enableDebugMode: boolean
  enableHotReload: boolean
  
  // Production
  enableErrorReporting: boolean
  enablePerformanceMonitoring: boolean
}

const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = import.meta.env[key]
  if (value === undefined && defaultValue === undefined) {
    console.warn(`Environment variable ${key} is not set`)
    return ''
  }
  return value || defaultValue || ''
}

const getEnvBool = (key: string, defaultValue = false): boolean => {
  const value = getEnvVar(key)
  if (value === '') return defaultValue
  return value.toLowerCase() === 'true'
}

const getEnvNumber = (key: string, defaultValue = 0): number => {
  const value = getEnvVar(key)
  if (value === '') return defaultValue
  const num = parseInt(value, 10)
  return isNaN(num) ? defaultValue : num
}

export const env: EnvironmentConfig = {
  // Application
  appName: getEnvVar('VITE_APP_NAME', 'EduAI Platform'),
  appVersion: getEnvVar('VITE_APP_VERSION', '1.0.0'),
  appEnv: (getEnvVar('VITE_APP_ENV', 'development') as EnvironmentConfig['appEnv']) || 'development',
  
  // API Configuration
  apiBaseUrl: getEnvVar('VITE_API_BASE_URL', 'http://localhost:3002/api/v1'),
  apiTimeout: getEnvNumber('VITE_API_TIMEOUT', 10000),
  
  // Authentication
  authStorageKey: getEnvVar('VITE_AUTH_STORAGE_KEY', 'eduai_auth_token'),
  authRefreshKey: getEnvVar('VITE_AUTH_REFRESH_KEY', 'eduai_refresh_token'),
  
  // External Services
  openaiApiKey: getEnvVar('VITE_OPENAI_API_KEY'),
  googleClientId: getEnvVar('VITE_GOOGLE_CLIENT_ID'),
  googleClientSecret: getEnvVar('VITE_GOOGLE_CLIENT_SECRET'),
  
  // Analytics
  googleAnalyticsId: getEnvVar('VITE_GOOGLE_ANALYTICS_ID'),
  mixpanelToken: getEnvVar('VITE_MIXPANEL_TOKEN'),
  
  // Feature Flags
  enableAnalytics: getEnvBool('VITE_ENABLE_ANALYTICS', false),
  enableChat: getEnvBool('VITE_ENABLE_CHAT', true),
  enableVideoCalls: getEnvBool('VITE_ENABLE_VIDEO_CALLS', false),
  enableOfflineMode: getEnvBool('VITE_ENABLE_OFFLINE_MODE', false),
  
  // Development
  enableMockApi: getEnvBool('VITE_ENABLE_MOCK_API', true),
  enableDebugMode: getEnvBool('VITE_ENABLE_DEBUG_MODE', true),
  enableHotReload: getEnvBool('VITE_ENABLE_HOT_RELOAD', true),
  
  // Production
  enableErrorReporting: getEnvBool('VITE_ENABLE_ERROR_REPORTING', false),
  enablePerformanceMonitoring: getEnvBool('VITE_ENABLE_PERFORMANCE_MONITORING', false),
}

// Validate required environment variables
const validateEnv = (): void => {
  const requiredVars = [
    'VITE_APP_NAME',
    'VITE_API_BASE_URL',
    'VITE_AUTH_STORAGE_KEY',
  ]
  
  const missingVars = requiredVars.filter(key => !import.meta.env[key])
  
  if (missingVars.length > 0) {
    console.warn('Missing required environment variables:', missingVars)
  }
}

// Run validation in development
if (env.appEnv === 'development') {
  validateEnv()
}

export default env
