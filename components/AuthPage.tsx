import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { GraduationCap, ArrowLeft, BookOpen, Users } from 'lucide-react';

export function AuthPage({ onNavigate }) {
  const [authMode, setAuthMode] = useState('login');
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    school: '',
    gradeLevel: '',
    subject: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const mockUser = {
      id: 1,
      name: formData.name || (userType === 'student' ? 'Alex Student' : 'Dr. Sarah Johnson'),
      email: formData.email || 'user@example.com',
      school: formData.school || 'Lincoln High School',
      gradeLevel: formData.gradeLevel || '10th Grade',
      subject: formData.subject || 'Mathematics',
      avatar: userType === 'student' 
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        : 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face',
      progressData: {
        quizzesTaken: 15,
        averageScore: 87,
        completedTopics: 24,
        studyStreak: 7,
        weakAreas: ['Algebra', 'Geometry'],
        strongAreas: ['Statistics', 'Trigonometry']
      }
    };

    const dashboardPage = userType === 'student' ? 'student-dashboard' : 'educator-dashboard';
    onNavigate(dashboardPage, { user: mockUser, userType });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            className="mb-4 text-gray-600 hover:text-gray-900"
            onClick={() => onNavigate('landing')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              EduAI
            </span>
          </div>
        </div>

        <Card className="bg-white/80 backdrop-blur-md shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-gray-900">
              {authMode === 'login' ? 'Welcome Back!' : 'Join EduAI'}
            </CardTitle>
            <p className="text-gray-600 mt-2">
              {authMode === 'login' 
                ? 'Continue your learning journey' 
                : 'Start your personalized learning experience'
              }
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <Tabs value={authMode} onValueChange={setAuthMode} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-indigo-600">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-white data-[state=active]:text-indigo-600">
                  Sign Up
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* User Type Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">I am a:</Label>
              <RadioGroup value={userType} onValueChange={setUserType} className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <RadioGroupItem value="student" id="student" className="peer sr-only" />
                  <Label 
                    htmlFor="student" 
                    className="flex flex-col items-center p-4 bg-gray-50 border-2 border-gray-200 rounded-xl cursor-pointer peer-checked:border-indigo-500 peer-checked:bg-indigo-50 hover:bg-gray-100 transition-all"
                  >
                    <BookOpen className="h-6 w-6 mb-2 text-gray-600 peer-checked:text-indigo-600" />
                    <span className="font-medium text-gray-900">Student</span>
                    <span className="text-xs text-gray-500 text-center">Learning with AI</span>
                  </Label>
                </div>
                
                <div className="relative">
                  <RadioGroupItem value="educator" id="educator" className="peer sr-only" />
                  <Label 
                    htmlFor="educator" 
                    className="flex flex-col items-center p-4 bg-gray-50 border-2 border-gray-200 rounded-xl cursor-pointer peer-checked:border-indigo-500 peer-checked:bg-indigo-50 hover:bg-gray-100 transition-all"
                  >
                    <Users className="h-6 w-6 mb-2 text-gray-600 peer-checked:text-indigo-600" />
                    <span className="font-medium text-gray-900">Educator</span>
                    <span className="text-xs text-gray-500 text-center">Teaching with AI</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    required
                  />
                </div>
              )}

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>

              {authMode === 'signup' && (
                <>
                  <div>
                    <Label htmlFor="school" className="text-sm font-medium text-gray-700">
                      School/Institution
                    </Label>
                    <Input
                      id="school"
                      name="school"
                      type="text"
                      placeholder="Enter your school name"
                      value={formData.school}
                      onChange={handleInputChange}
                      className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  {userType === 'student' ? (
                    <div>
                      <Label htmlFor="gradeLevel" className="text-sm font-medium text-gray-700">
                        Grade Level
                      </Label>
                      <Input
                        id="gradeLevel"
                        name="gradeLevel"
                        type="text"
                        placeholder="e.g., 10th Grade"
                        value={formData.gradeLevel}
                        onChange={handleInputChange}
                        className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                      />
                    </div>
                  ) : (
                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
                        Primary Subject
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="e.g., Mathematics"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="mt-1 bg-white border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                      />
                    </div>
                  )}
                </>
              )}

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium py-3 rounded-xl transition-all"
              >
                {authMode === 'login' ? 'Sign In to EduAI' : 'Create Account'}
              </Button>
            </form>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  type="button"
                  className="text-indigo-600 hover:text-indigo-500 font-medium transition-colors"
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                >
                  {authMode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>

            {authMode === 'signup' && (
              <p className="text-xs text-gray-500 text-center">
                By creating an account, you agree to our Terms of Service and Privacy Policy.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
