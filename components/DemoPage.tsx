import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Play, GraduationCap } from 'lucide-react';

export function DemoPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => onNavigate('landing')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  EduAI Demo
                </span>
              </div>
            </div>
            <Button onClick={() => onNavigate('auth')} className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Demo Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Experience EduAI in Action
          </h1>
          <p className="text-xl text-gray-600">
            See how our AI tutor can help you learn more effectively
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-md border-0 shadow-2xl">
          <CardContent className="p-8">
            <div className="aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="h-8 w-8 text-white ml-1" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Demo Video</h3>
                <p className="text-gray-600">Click to see EduAI in action</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">ðŸ¤–</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">AI Tutor Chat</h4>
                <p className="text-sm text-gray-600">Ask questions and get instant, personalized explanations</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">ðŸ“Š</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                <p className="text-sm text-gray-600">Monitor your learning journey with detailed analytics</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">ðŸŽ¯</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Personalized Learning</h4>
                <p className="text-sm text-gray-600">Get customized study plans based on your strengths</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('auth')}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-3"
              >
                Start Your Learning Journey
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
