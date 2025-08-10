import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  GraduationCap,
  Users,
  BookOpen,
  TrendingUp,
  Settings,
  LogOut,
  BarChart3,
  Calendar,
  MessageSquare,
  Target
} from 'lucide-react';

export function EducatorDashboard({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <div className="w-64 bg-white/80 backdrop-blur-md shadow-lg border-r border-purple-100">
        <div className="p-6 border-b border-purple-100">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">Educator</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            <Button
              variant={activeTab === 'overview' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('overview')}
            >
              <BarChart3 className="h-4 w-4 mr-3" />
              Overview
            </Button>
            <Button
              variant={activeTab === 'students' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('students')}
            >
              <Users className="h-4 w-4 mr-3" />
              Students
            </Button>
            <Button
              variant={activeTab === 'courses' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('courses')}
            >
              <BookOpen className="h-4 w-4 mr-3" />
              Courses
            </Button>
            <Button
              variant={activeTab === 'analytics' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp className="h-4 w-4 mr-3" />
              Analytics
            </Button>
            <Button
              variant={activeTab === 'settings' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="h-4 w-4 mr-3" />
              Settings
            </Button>
          </div>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={onLogout}>
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-purple-100">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Educator Dashboard</h1>
              <p className="text-gray-600">Monitor student progress and manage your courses</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EduAI
              </span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Total Students</p>
                        <p className="text-2xl font-bold">156</p>
                      </div>
                      <Users className="h-8 w-8 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100">Active Courses</p>
                        <p className="text-2xl font-bold">8</p>
                      </div>
                      <BookOpen className="h-8 w-8 text-green-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100">Avg Progress</p>
                        <p className="text-2xl font-bold">78%</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100">Completion Rate</p>
                        <p className="text-2xl font-bold">92%</p>
                      </div>
                      <Target className="h-8 w-8 text-orange-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-md border-0">
                  <CardContent className="p-6 text-center">
                    <Users className="h-8 w-8 text-indigo-500 mx-auto mb-3" />
                    <h3 className="font-medium text-gray-900 mb-2">View Students</h3>
                    <p className="text-sm text-gray-600 mb-4">Monitor individual student progress and performance</p>
                    <Button onClick={() => setActiveTab('students')} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      View All
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-md border-0">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                    <h3 className="font-medium text-gray-900 mb-2">Manage Courses</h3>
                    <p className="text-sm text-gray-600 mb-4">Create and edit course content and assignments</p>
                    <Button onClick={() => setActiveTab('courses')} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      Manage
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-md border-0">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                    <h3 className="font-medium text-gray-900 mb-2">View Analytics</h3>
                    <p className="text-sm text-gray-600 mb-4">Get detailed insights on class performance</p>
                    <Button onClick={() => setActiveTab('analytics')} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      Analyze
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Other tabs - placeholder content */}
          {activeTab !== 'overview' && (
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {activeTab === 'students' && <Users className="h-8 w-8 text-indigo-500" />}
                  {activeTab === 'courses' && <BookOpen className="h-8 w-8 text-purple-500" />}
                  {activeTab === 'analytics' && <BarChart3 className="h-8 w-8 text-blue-500" />}
                  {activeTab === 'settings' && <Settings className="h-8 w-8 text-gray-500" />}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 capitalize">{activeTab}</h3>
                <p className="text-gray-600">
                  {activeTab === 'students' && 'Student management features will be available here'}
                  {activeTab === 'courses' && 'Course creation and management tools will be available here'}
                  {activeTab === 'analytics' && 'Detailed analytics and reporting features will be available here'}
                  {activeTab === 'settings' && 'Educator preferences and settings will be available here'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
