import React, { Suspense, lazy } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { ErrorBoundary } from '@/components/error/ErrorBoundary'
import { PageLoading } from '@/components/ui/loading'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Lazy load pages for better performance
const LandingPage = lazy(() => import('@/components/LandingPage').then(module => ({ default: module.LandingPage })))
const AuthPage = lazy(() => import('@/components/AuthPage').then(module => ({ default: module.AuthPage })))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const SubjectsPage = lazy(() => import('@/pages/SubjectsPage'))
const TopicsPage = lazy(() => import('@/pages/TopicsPage'))
const LessonsPage = lazy(() => import('@/pages/LessonsPage'))
const QuizPage = lazy(() => import('@/pages/QuizPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

// Layout components
const AppLayout = lazy(() => import('@/components/layout/AppLayout'))
const AuthLayout = lazy(() => import('@/components/layout/AuthLayout'))

// Loading component for lazy-loaded routes
const RouteLoading = () => <PageLoading message="Loading page..." />

// Error fallback for routes
const RouteErrorFallback = ({ error }: { error: Error }) => (
  <div className="min-h-screen flex items-center justify-center p-4">
    <div className="text-center space-y-4">
      <h1 className="text-2xl font-bold text-destructive">Page Error</h1>
      <p className="text-muted-foreground">
        {process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong loading this page.'}
      </p>
    </div>
  </div>
)

// Route configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ErrorBoundary fallback={<RouteErrorFallback error={new Error('Layout Error')} />}>
        <Suspense fallback={<RouteLoading />}>
          <LandingPage />
        </Suspense>
      </ErrorBoundary>
    ),
  },
  {
    path: '/auth',
    element: (
      <ErrorBoundary fallback={<RouteErrorFallback error={new Error('Auth Layout Error')} />}>
        <Suspense fallback={<RouteLoading />}>
          <AuthLayout />
        </Suspense>
      </ErrorBoundary>
    ),
    children: [
      {
        path: 'login',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <AuthPage />
          </Suspense>
        ),
      },
      {
        path: 'register',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <AuthPage />
          </Suspense>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <AuthPage />
          </Suspense>
        ),
      },
      {
        path: 'reset-password',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <AuthPage />
          </Suspense>
        ),
      },
      {
        index: true,
        element: <Navigate to="/auth/login" replace />,
      },
    ],
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <ErrorBoundary fallback={<RouteErrorFallback error={new Error('App Layout Error')} />}>
          <Suspense fallback={<RouteLoading />}>
            <AppLayout />
          </Suspense>
        </ErrorBoundary>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'subjects',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <SubjectsPage />
          </Suspense>
        ),
      },
      {
        path: 'subjects/:subjectId',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <TopicsPage />
          </Suspense>
        ),
      },
      {
        path: 'subjects/:subjectId/topics/:topicId',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <LessonsPage />
          </Suspense>
        ),
      },
      {
        path: 'lessons/:lessonId',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <LessonsPage />
          </Suspense>
        ),
      },
      {
        path: 'quiz/:quizId',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <QuizPage />
          </Suspense>
        ),
      },
      {
        path: 'profile',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <ProfilePage />
          </Suspense>
        ),
      },
      {
        path: 'settings',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <SettingsPage />
          </Suspense>
        ),
      },
    ],
  },
  // Student-specific routes
  {
    path: '/student',
    element: (
      <ProtectedRoute requiredRoles={['student']}>
        <ErrorBoundary fallback={<RouteErrorFallback error={new Error('Student Layout Error')} />}>
          <Suspense fallback={<RouteLoading />}>
            <AppLayout />
          </Suspense>
        </ErrorBoundary>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/student/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'progress',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>Student Progress Page</div>
          </Suspense>
        ),
      },
      {
        path: 'assignments',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>Student Assignments Page</div>
          </Suspense>
        ),
      },
    ],
  },
  // Educator-specific routes
  {
    path: '/educator',
    element: (
      <ProtectedRoute requiredRoles={['educator']}>
        <ErrorBoundary fallback={<RouteErrorFallback error={new Error('Educator Layout Error')} />}>
          <Suspense fallback={<RouteLoading />}>
            <AppLayout />
          </Suspense>
        </ErrorBoundary>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/educator/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'content',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>Content Management Page</div>
          </Suspense>
        ),
      },
      {
        path: 'students',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>Student Management Page</div>
          </Suspense>
        ),
      },
      {
        path: 'analytics',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>Analytics Page</div>
          </Suspense>
        ),
      },
    ],
  },
  // Admin routes
  {
    path: '/admin',
    element: (
      <ProtectedRoute requiredRoles={['admin']}>
        <ErrorBoundary fallback={<RouteErrorFallback error={new Error('Admin Layout Error')} />}>
          <Suspense fallback={<RouteLoading />}>
            <AppLayout />
          </Suspense>
        </ErrorBoundary>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'users',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>User Management Page</div>
          </Suspense>
        ),
      },
      {
        path: 'system',
        element: (
          <Suspense fallback={<RouteLoading />}>
            <div>System Settings Page</div>
          </Suspense>
        ),
      },
    ],
  },
  // Catch-all route for 404
  {
    path: '*',
    element: (
      <Suspense fallback={<RouteLoading />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
])

// Main Router component
export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />
}

// Route utilities
export const routes = {
  home: '/',
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  app: {
    dashboard: '/app/dashboard',
    subjects: '/app/subjects',
    subject: (id: string) => `/app/subjects/${id}`,
    topic: (subjectId: string, topicId: string) => `/app/subjects/${subjectId}/topics/${topicId}`,
    lesson: (id: string) => `/app/lessons/${id}`,
    quiz: (id: string) => `/app/quiz/${id}`,
    profile: '/app/profile',
    settings: '/app/settings',
  },
  student: {
    dashboard: '/student/dashboard',
    progress: '/student/progress',
    assignments: '/student/assignments',
  },
  educator: {
    dashboard: '/educator/dashboard',
    content: '/educator/content',
    students: '/educator/students',
    analytics: '/educator/analytics',
  },
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    system: '/admin/system',
  },
}

export default AppRouter
