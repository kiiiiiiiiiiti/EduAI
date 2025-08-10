import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { 
  GraduationCap,
  Send,
  RotateCcw,
  Lightbulb,
  Copy,
  Home,
  MessageSquare,
  Clock,
  Settings,
  LogOut,
  TrendingUp,
  Target,
  BookOpen,
  Upload,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search
} from 'lucide-react';

export function StudentDashboard({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [currentSubject, setCurrentSubject] = useState('mathematics');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hi " + user.name + "! I'm your AI tutor. What would you like to learn today?",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const messagesEndRef = useRef(null);

  const subjects = [
    { value: 'mathematics', label: 'Mathematics', icon: 'ðŸ”¢' },
    { value: 'science', label: 'Science', icon: 'ðŸ§ª' },
    { value: 'english', label: 'English', icon: 'ðŸ“' },
    { value: 'history', label: 'History', icon: 'ðŸ“š' },
    { value: 'physics', label: 'Physics', icon: 'âš¡' },
    { value: 'chemistry', label: 'Chemistry', icon: 'ðŸ§¬' }
  ];

  const learningTips = [
    {
      title: "Break Down Complex Problems",
      content: "When facing a difficult math problem, try breaking it into smaller, manageable steps.",
      subject: "Mathematics"
    },
    {
      title: "Use the Feynman Technique",
      content: "Explain concepts in simple terms as if teaching someone else to test your understanding.",
      subject: "General"
    },
    {
      title: "Practice Active Reading",
      content: "Take notes, ask questions, and summarize what you read to improve comprehension.",
      subject: "English"
    },
    {
      title: "Create Mental Models",
      content: "Visualize scientific processes and concepts to make them easier to remember.",
      subject: "Science"
    }
  ];

  const quickActions = [
    { text: "Explain this more simply", icon: Lightbulb },
    { text: "Give me an example", icon: Copy },
    { text: "Show me step by step", icon: Target },
    { text: "Test my understanding", icon: BookOpen }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!question.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: question,
      timestamp: new Date().toLocaleTimeString(),
      subject: currentSubject
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'ai',
        content: generateAIResponse(question, currentSubject),
        timestamp: new Date().toLocaleTimeString(),
        actions: quickActions.slice(0, 3)
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAIResponse = (question, subject) => {
    const responses = {
      mathematics: "Great question! Let me break this down step by step. In mathematics, it's important to understand the underlying principles before applying formulas.",
      science: "Excellent inquiry! This concept relates to fundamental scientific principles. Let me explain the theory and then show you practical applications.",
      english: "That's a thoughtful question about language and literature. Understanding context and literary devices will help you analyze this better.",
      history: "Interesting historical question! To understand this event, we need to consider the social, political, and economic factors of that time period.",
      physics: "Good physics question! This involves fundamental laws of physics. Let me explain the concept and show you how to apply the relevant equations.",
      chemistry: "Great chemistry question! This involves molecular interactions and chemical bonds. Let me explain the process step by step."
    };
    
    return responses[subject] || "That's an interesting question! Let me help you understand this concept better.";
  };

  const handleQuickAction = (action) => {
    const actionMessage = {
      id: messages.length + 1,
      type: 'user',
      content: action,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, actionMessage]);

    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'ai',
        content: `Sure! Let me ${action.toLowerCase()} for you. Here's a more detailed explanation...`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 800);
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % learningTips.length);
  };

  const prevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + learningTips.length) % learningTips.length);
  };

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
              <p className="text-sm text-gray-500">{user.gradeLevel}</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            <Button
              variant={activeTab === 'home' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('home')}
            >
              <Home className="h-4 w-4 mr-3" />
              Home
            </Button>
            <Button
              variant={activeTab === 'tutor' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('tutor')}
            >
              <MessageSquare className="h-4 w-4 mr-3" />
              My Tutor
            </Button>
            <Button
              variant={activeTab === 'history' ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('history')}
            >
              <Clock className="h-4 w-4 mr-3" />
              History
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

        {/* Progress Widget */}
        <div className="p-4 m-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white">
          <h4 className="font-medium mb-2">Today's Progress</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Study Streak</span>
              <span>{user.progressData.studyStreak} days</span>
            </div>
            <Progress value={75} className="bg-white/20" />
            <p className="text-xs opacity-90">Keep going! You're doing great!</p>
          </div>
        </div>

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
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'home' && 'Dashboard'}
                {activeTab === 'tutor' && 'AI Tutor'}
                {activeTab === 'history' && 'Learning History'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-gray-600">
                {activeTab === 'home' && 'Welcome back! Ready to learn?'}
                {activeTab === 'tutor' && 'Ask me anything about your studies'}
                {activeTab === 'history' && 'Review your past sessions'}
                {activeTab === 'settings' && 'Customize your learning experience'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => onNavigate('analytics')}>
                <TrendingUp className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          {/* Home Tab */}
          {activeTab === 'home' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Quizzes Taken</p>
                        <p className="text-2xl font-bold">{user.progressData.quizzesTaken}</p>
                      </div>
                      <Target className="h-8 w-8 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100">Average Score</p>
                        <p className="text-2xl font-bold">{user.progressData.averageScore}%</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100">Topics Mastered</p>
                        <p className="text-2xl font-bold">{user.progressData.completedTopics}</p>
                      </div>
                      <BookOpen className="h-8 w-8 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100">Study Streak</p>
                        <p className="text-2xl font-bold">{user.progressData.studyStreak} days</p>
                      </div>
                      <GraduationCap className="h-8 w-8 text-orange-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Learning Tips Carousel */}
              <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900">ðŸ’¡ Learning Tips</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={prevTip}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={nextTip}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="animate-fade-in-up">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Lightbulb className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{learningTips[currentTipIndex].title}</h4>
                        <p className="text-gray-600 text-sm">{learningTips[currentTipIndex].content}</p>
                        <Badge variant="secondary" className="mt-2 text-xs">
                          {learningTips[currentTipIndex].subject}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/80 backdrop-blur-md border-0" onClick={() => setActiveTab('tutor')}>
                  <CardContent className="p-4 text-center">
                    <MessageSquare className="h-8 w-8 text-indigo-500 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">Ask AI Tutor</h4>
                    <p className="text-sm text-gray-600">Get instant help</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/80 backdrop-blur-md border-0">
                  <CardContent className="p-4 text-center">
                    <Upload className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">Upload Assignment</h4>
                    <p className="text-sm text-gray-600">Get help with homework</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/80 backdrop-blur-md border-0" onClick={() => onNavigate('analytics')}>
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">View Progress</h4>
                    <p className="text-sm text-gray-600">Check your analytics</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/80 backdrop-blur-md border-0">
                  <CardContent className="p-4 text-center">
                    <Search className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">Study Resources</h4>
                    <p className="text-sm text-gray-600">Browse materials</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* AI Tutor Tab */}
          {activeTab === 'tutor' && (
            <div className="h-full flex flex-col">
              {/* Subject Selection */}
              <div className="mb-4">
                <Select value={currentSubject} onValueChange={setCurrentSubject}>
                  <SelectTrigger className="w-64 bg-white border-gray-300">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.value} value={subject.value}>
                        <span className="flex items-center">
                          <span className="mr-2">{subject.icon}</span>
                          {subject.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Chat Messages */}
              <Card className="flex-1 mb-4 bg-white/80 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                          message.type === 'user'
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.type === 'user' ? 'text-indigo-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp}
                          </p>
                          
                          {message.actions && (
                            <div className="mt-3 space-y-1">
                              {message.actions.map((action, idx) => (
                                <Button
                                  key={idx}
                                  variant="outline"
                                  size="sm"
                                  className="w-full text-xs justify-start bg-white/90 hover:bg-white"
                                  onClick={() => handleQuickAction(action.text)}
                                >
                                  <action.icon className="h-3 w-3 mr-1" />
                                  {action.text}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </CardContent>
              </Card>

              {/* Message Input */}
              <div className="flex space-x-2">
                <Input
                  placeholder="Ask me anything about your studies..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-white border-gray-300 focus:border-indigo-500"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!question.trim()}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Other tabs content can be added here */}
          {activeTab === 'history' && (
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Learning History</h3>
                <p className="text-gray-600">Your past tutoring sessions will appear here</p>
              </CardContent>
            </Card>
          )}

          {activeTab === 'settings' && (
            <Card className="bg-white/80 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
                <p className="text-gray-600">Customize your learning preferences</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
