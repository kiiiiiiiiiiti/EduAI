import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRoles?: string[]
  fallback?: React.ReactNode
  redirectTo?: string
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles = [],
  fallback,
  redirectTo = '/login',
}) => {
  const { isAuthenticated, isLoading, user, hasRole } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // Check if user is authenticated
  if (!isAuthenticated || !user) {
    // Save the attempted URL for redirect after login
    const searchParams = new URLSearchParams()
    searchParams.set('redirect', location.pathname + location.search)
    
    navigate(`${redirectTo}?${searchParams.toString()}`)
    return null
  }

  // Check if user has required roles
  if (requiredRoles.length > 0 && !hasRole(requiredRoles)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-destructive">Access Denied</h1>
          <p className="text-muted-foreground">
            You don't have permission to access this page.
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Convenience components for specific roles
export const StudentRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRoles={['student']} fallback={
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-destructive">Student Access Required</h1>
        <p className="text-muted-foreground">
          This page is only available to students.
        </p>
      </div>
    </div>
  }>
    {children}
  </ProtectedRoute>
)

export const EducatorRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRoles={['educator']} fallback={
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-destructive">Educator Access Required</h1>
        <p className="text-muted-foreground">
          This page is only available to educators.
        </p>
      </div>
    </div>
  }>
    {children}
  </ProtectedRoute>
)

export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRoles={['admin']} fallback={
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-destructive">Admin Access Required</h1>
        <p className="text-muted-foreground">
          This page is only available to administrators.
        </p>
      </div>
    </div>
  }>
    {children}
  </ProtectedRoute>
)

export default ProtectedRoute
