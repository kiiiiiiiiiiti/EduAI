import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary/80 items-center justify-center">
        <div className="text-center text-white space-y-6">
          <div className="flex items-center justify-center space-x-3">
            <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold">EduAI</h1>
              <p className="text-white/80 text-lg">Your AI Learning Companion</p>
            </div>
          </div>
          
          <div className="max-w-md space-y-4">
            <h2 className="text-2xl font-semibold">
              Transform Your Learning Experience
            </h2>
            <p className="text-white/90 leading-relaxed">
              Discover personalized learning paths, interactive lessons, and AI-powered 
              assistance that adapts to your unique learning style.
            </p>
          </div>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-white/80">
            <div className="text-center">
              <div className="text-2xl font-bold">10K+</div>
              <div>Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div>Lessons Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">95%</div>
              <div>Success Rate</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-2xl">EduAI</span>
            </Link>
          </div>
          
          {/* Auth Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border">
            <Outlet />
          </div>
          
          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground">
            <p>
              By continuing, you agree to our{' '}
              <Link to="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
