import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Target,
  Brain,
  Calendar,
  Clock,
  Award,
  AlertCircle,
  CheckCircle,
  BarChart3,
  PieChart,
  GraduationCap
} from 'lucide-react';

export function AnalyticsPage({ user, userType, onNavigate, onLogout }) {
  const topicMastery = [
    { topic: 'Algebra', progress: 85, status: 'strong', improvement: '+15%' },
    { topic: 'Geometry', progress: 92, status: 'strong', improvement: '+8%' },
    { topic: 'Statistics', progress: 78, status: 'improving', improvement: '+22%' },
    { topic: 'Trigonometry', progress: 65, status: 'needs-work', improvement: '+5%' },
    { topic: 'Calculus', progress: 45, status: 'weak', improvement: '+3%' }
  ];

  const weeklyProgress = [
    { day: 'Mon', sessions: 3, score: 85 },
    { day: 'Tue', sessions: 2, score: 78 },
    { day: 'Wed', sessions: 4, score: 92 },
    { day: 'Thu', sessions: 1, score: 88 },
    { day: 'Fri', sessions: 3, score: 76 },
    { day: 'Sat', sessions: 2, score: 94 },
    { day: 'Sun', sessions: 1, score: 82 }
  ];

  const aiRecommendations = [
    {
      type: 'focus',
      title: 'Focus on Trigonometry',
      description: 'You\'ve shown improvement in other areas. Spending 30 minutes daily on trigonometry could boost your overall math performance.',
      priority: 'high',
      estimatedTime: '2 weeks'
    },
    {
      type: 'practice',
      title: 'Practice Calculus Fundamentals',
      description: 'Your calculus scores suggest you need to strengthen basic concepts before moving to advanced topics.',
      priority: 'medium',
      estimatedTime: '3 weeks'
    },
    {
      type: 'schedule',
      title: 'Optimize Study Schedule',
      description: 'You perform best on Wednesdays and Saturdays. Consider scheduling challenging topics on these days.',
      priority: 'low',
      estimatedTime: '1 week'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'strong': return 'bg-green-100 text-green-700 border-green-200';
      case 'improving': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'needs-work': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'weak': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'strong': return <CheckCircle className="h-4 w-4" />;
      case 'improving': return <TrendingUp className="h-4 w-4" />;
      case 'needs-work': return <Clock className="h-4 w-4" />;
      case 'weak': return <AlertCircle className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const navigateBack = () => {
    if (userType === 'student') {
      onNavigate('student-dashboard');
    } else {
      onNavigate('educator-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={navigateBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  EduAI Analytics
                </span>
              </div>
            </div>
            {user && (
              <div className="flex items-center space-x-4">
                <Button variant="outline" onClick={onLogout}>
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Analytics</h1>
          <p className="text-gray-600">Track your progress and get personalized insights to improve your academic performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Overall Progress</p>
                  <p className="text-3xl font-bold">{user.progressData.averageScore}%</p>
                  <p className="text-blue-200 text-xs mt-1">+12% this month</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Study Streak</p>
                  <p className="text-3xl font-bold">{user.progressData.studyStreak}</p>
                  <p className="text-green-200 text-xs mt-1">days in a row</p>
                </div>
                <Calendar className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Topics Mastered</p>
                  <p className="text-3xl font-bold">{user.progressData.completedTopics}</p>
                  <p className="text-purple-200 text-xs mt-1">out of 50 total</p>
                </div>
                <Award className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Study Time</p>
                  <p className="text-3xl font-bold">24h</p>
                  <p className="text-orange-200 text-xs mt-1">this week</p>
                </div>
                <Clock className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Topic Mastery */}
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-semibold text-gray-900">Topic Mastery</CardTitle>
                <BarChart3 className="h-5 w-5 text-gray-500" />
              </CardHeader>
              <CardContent className="space-y-4">
                {topicMastery.map((topic, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{topic.topic}</span>
                        <Badge className={`text-xs px-2 py-1 ${getStatusColor(topic.status)}`}>
                          {getStatusIcon(topic.status)}
                          <span className="ml-1 capitalize">{topic.status.replace('-', ' ')}</span>
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{topic.improvement}</span>
                        <span className="font-semibold text-gray-900">{topic.progress}%</span>
                      </div>
                    </div>
                    <Progress 
                      value={topic.progress} 
                      className={`h-2 ${
                        topic.progress >= 80 ? 'bg-green-100' : 
                        topic.progress >= 60 ? 'bg-blue-100' : 
                        'bg-red-100'
                      }`}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weekly Performance */}
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-semibold text-gray-900">Weekly Performance</CardTitle>
                <PieChart className="h-5 w-5 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {weeklyProgress.map((day, index) => (
                    <div key={index} className="text-center">
                      <div className="text-xs text-gray-500 mb-2">{day.day}</div>
                      <div 
                        className="w-full bg-gradient-to-t from-indigo-500 to-purple-600 rounded-lg text-white text-xs py-2 mb-1"
                        style={{ height: `${Math.max(day.sessions * 20, 20)}px` }}
                      >
                        {day.sessions}
                      </div>
                      <div className="text-xs font-medium text-gray-700">{day.score}%</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-xs text-gray-500">
                  <span>Sessions</span>
                  <span>Average Score</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* AI Recommendations */}
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-gray-900">ðŸ¤– AI Recommendations</CardTitle>
                <Brain className="h-5 w-5 text-indigo-500" />
              </CardHeader>
              <CardContent className="space-y-4">
                {aiRecommendations.map((rec, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{rec.title}</h4>
                      <Badge className={`text-xs px-2 py-1 ${getPriorityColor(rec.priority)}`}>
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{rec.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Est. {rec.estimatedTime}</span>
                      <Button size="sm" variant="outline" className="text-xs px-3 py-1">
                        Apply
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Strengths & Weaknesses */}
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Strengths & Areas to Improve</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-green-700 mb-2 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Strengths
                  </h4>
                  <div className="space-y-1">
                    {user.progressData.strongAreas.map((area, index) => (
                      <Badge key={index} variant="secondary" className="mr-1 mb-1 bg-green-50 text-green-700">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-orange-700 mb-2 flex items-center">
                    <Target className="h-4 w-4 mr-1" />
                    Focus Areas
                  </h4>
                  <div className="space-y-1">
                    {user.progressData.weakAreas.map((area, index) => (
                      <Badge key={index} variant="secondary" className="mr-1 mb-1 bg-orange-50 text-orange-700">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <Brain className="h-8 w-8 mx-auto mb-3 text-white" />
                <h3 className="font-semibold mb-2">Ready to Improve?</h3>
                <p className="text-indigo-100 text-sm mb-4">
                  Start a personalized study session based on your analytics
                </p>
                <Button 
                  className="bg-white text-indigo-600 hover:bg-gray-100 w-full"
                  onClick={navigateBack}
                >
                  Start Learning
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
