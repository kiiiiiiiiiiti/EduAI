import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  CheckCircle, 
  Clock, 
  BookOpen,
  FileText,
  Video,
  Image,
  Code,
  Download,
  Share2,
  Bookmark,
  MessageSquare,
  HelpCircle,
  Target,
  Award,
  BarChart3,
  Lock,
  Unlock
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { routes } from '@/routes'
import { useToast } from '@/components/Toast'

// Lesson interface
interface Lesson {
  id: string
  title: string
  description: string
  content: string
  duration: number // in minutes
  type: 'video' | 'text' | 'interactive' | 'quiz'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  isCompleted: boolean
  isLocked: boolean
  progress: number // 0-100
  resources: {
    type: 'pdf' | 'video' | 'image' | 'code'
    name: string
    url: string
  }[]
  quiz?: {
    questions: number
    timeLimit: number
    passingScore: number
  }
}

// Topic interface
interface Topic {
  id: string
  title: string
  description: string
  lessons: Lesson[]
  progress: number
  isCompleted: boolean
}

// Mock data
const mockTopic: Topic = {
  id: '1',
  title: 'Introduction to Calculus',
  description: 'Learn the fundamental concepts of calculus including limits, derivatives, and integrals.',
  progress: 60,
  isCompleted: false,
  lessons: [
    {
      id: '1',
      title: 'What is Calculus?',
      description: 'An overview of calculus and its applications in mathematics and science.',
      content: `
        <h2>Introduction to Calculus</h2>
        <p>Calculus is a branch of mathematics that deals with continuous change. It has two main branches:</p>
        <ul>
          <li><strong>Differential Calculus:</strong> Studies rates of change and slopes of curves</li>
          <li><strong>Integral Calculus:</strong> Studies accumulation of quantities and areas under curves</li>
        </ul>
        <p>Calculus was developed independently by Isaac Newton and Gottfried Leibniz in the late 17th century.</p>
        
        <h3>Key Concepts</h3>
        <p>In this course, you'll learn about:</p>
        <ul>
          <li>Limits and continuity</li>
          <li>Derivatives and their applications</li>
          <li>Integrals and their applications</li>
          <li>Real-world problem solving</li>
        </ul>
      `,
      duration: 15,
      type: 'text',
      difficulty: 'beginner',
      isCompleted: true,
      isLocked: false,
      progress: 100,
      resources: [
        { type: 'pdf', name: 'Calculus Overview', url: '/resources/calculus-overview.pdf' },
        { type: 'video', name: 'Introduction Video', url: '/videos/intro-calculus.mp4' }
      ]
    },
    {
      id: '2',
      title: 'Understanding Limits',
      description: 'Learn about limits and how they form the foundation of calculus.',
      content: `
        <h2>Understanding Limits</h2>
        <p>A limit describes the value that a function approaches as the input approaches some value.</p>
        
        <h3>Definition</h3>
        <p>The limit of f(x) as x approaches a is L, written as:</p>
        <p style="text-align: center; font-size: 1.2em; margin: 1rem 0;">lim(x→a) f(x) = L</p>
        
        <h3>Examples</h3>
        <p>Consider the function f(x) = x² - 1</p>
        <p>What is lim(x→2) f(x)?</p>
        <p>Solution: As x approaches 2, f(x) approaches 2² - 1 = 4 - 1 = 3</p>
        <p>Therefore, lim(x→2) f(x) = 3</p>
        
        <h3>Key Properties</h3>
        <ul>
          <li>Limits can exist even if the function is not defined at that point</li>
          <li>Limits are unique (if they exist)</li>
          <li>Limits follow algebraic properties</li>
        </ul>
      `,
      duration: 20,
      type: 'interactive',
      difficulty: 'beginner',
      isCompleted: false,
      isLocked: false,
      progress: 60,
      resources: [
        { type: 'pdf', name: 'Limits Practice Problems', url: '/resources/limits-practice.pdf' },
        { type: 'code', name: 'Interactive Calculator', url: '/tools/limit-calculator' }
      ]
    },
    {
      id: '3',
      title: 'Derivatives Basics',
      description: 'Introduction to derivatives and their geometric interpretation.',
      content: `
        <h2>Derivatives Basics</h2>
        <p>The derivative of a function represents the rate of change of the function with respect to its variable.</p>
        
        <h3>Definition</h3>
        <p>The derivative of f(x) at point a is:</p>
        <p style="text-align: center; font-size: 1.2em; margin: 1rem 0;">f'(a) = lim(h→0) [f(a+h) - f(a)]/h</p>
        
        <h3>Geometric Interpretation</h3>
        <p>The derivative at a point represents the slope of the tangent line to the curve at that point.</p>
        
        <h3>Common Derivatives</h3>
        <ul>
          <li>d/dx(xⁿ) = nxⁿ⁻¹</li>
          <li>d/dx(sin x) = cos x</li>
          <li>d/dx(cos x) = -sin x</li>
          <li>d/dx(eˣ) = eˣ</li>
        </ul>
      `,
      duration: 25,
      type: 'video',
      difficulty: 'intermediate',
      isCompleted: false,
      isLocked: false,
      progress: 0,
      resources: [
        { type: 'video', name: 'Derivatives Explained', url: '/videos/derivatives-basics.mp4' },
        { type: 'pdf', name: 'Derivative Rules', url: '/resources/derivative-rules.pdf' }
      ]
    },
    {
      id: '4',
      title: 'Quiz: Limits and Derivatives',
      description: 'Test your understanding of limits and derivatives.',
      content: 'This is a quiz to test your knowledge of limits and derivatives.',
      duration: 30,
      type: 'quiz',
      difficulty: 'intermediate',
      isCompleted: false,
      isLocked: true,
      progress: 0,
      resources: [],
      quiz: {
        questions: 10,
        timeLimit: 30,
        passingScore: 70
      }
    }
  ]
}

export const LessonsPage: React.FC = () => {
  const { subjectId, topicId, lessonId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { toast } = useToast()
  
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)
  const [showSidebar, setShowSidebar] = useState(true)
  const [isMarkingComplete, setIsMarkingComplete] = useState(false)

  // Find current lesson
  const currentLesson = mockTopic.lessons[currentLessonIndex]
  const totalLessons = mockTopic.lessons.length
  const completedLessons = mockTopic.lessons.filter(lesson => lesson.isCompleted).length

  // Navigation functions
  const goToPreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
      setCurrentProgress(0)
      setIsPlaying(false)
    }
  }

  const goToNextLesson = () => {
    if (currentLessonIndex < totalLessons - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1)
      setCurrentProgress(0)
      setIsPlaying(false)
    }
  }

  const goToLesson = (index: number) => {
    setCurrentLessonIndex(index)
    setCurrentProgress(0)
    setIsPlaying(false)
  }

  // Progress tracking
  const markLessonComplete = async () => {
    if (currentLesson.isCompleted) return

    setIsMarkingComplete(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update lesson completion status
      currentLesson.isCompleted = true
      currentLesson.progress = 100
      
      toast.success('Lesson completed!', {
        description: 'Great job! You\'ve completed this lesson.'
      })
      
      // Auto-advance to next lesson if available
      if (currentLessonIndex < totalLessons - 1) {
        setTimeout(() => {
          goToNextLesson()
        }, 1500)
      }
    } catch (error) {
      toast.error('Failed to mark lesson as complete')
    } finally {
      setIsMarkingComplete(false)
    }
  }

  const updateProgress = (progress: number) => {
    setCurrentProgress(progress)
    currentLesson.progress = progress
  }

  // Resource handling
  const downloadResource = (resource: any) => {
    toast.info(`Downloading ${resource.name}...`)
    // Simulate download
    setTimeout(() => {
      toast.success(`${resource.name} downloaded successfully`)
    }, 2000)
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="h-4 w-4" />
      case 'video': return <Video className="h-4 w-4" />
      case 'image': return <Image className="h-4 w-4" />
      case 'code': return <Code className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      {showSidebar && (
        <div className="w-80 border-r bg-muted/30 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{mockTopic.title}</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSidebar(false)}
                className="lg:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{completedLessons}/{totalLessons} lessons</span>
              </div>
              <Progress value={(completedLessons / totalLessons) * 100} className="h-2" />
            </div>

            <div className="space-y-2">
              {mockTopic.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    index === currentLessonIndex
                      ? 'bg-primary text-primary-foreground'
                      : lesson.isCompleted
                      ? 'bg-green-100 text-green-800 hover:bg-green-200'
                      : lesson.isLocked
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-background hover:bg-accent'
                  }`}
                  onClick={() => !lesson.isLocked && goToLesson(index)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {lesson.isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : lesson.isLocked ? (
                        <Lock className="h-4 w-4" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-current" />
                      )}
                      <span className="text-sm font-medium">{lesson.title}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span className="text-xs">{lesson.duration}m</span>
                    </div>
                  </div>
                  {lesson.progress > 0 && lesson.progress < 100 && (
                    <Progress value={lesson.progress} className="h-1 mt-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSidebar(!showSidebar)}
                className="lg:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              
              <div>
                <h1 className="text-xl font-semibold">{currentLesson.title}</h1>
                <p className="text-sm text-muted-foreground">
                  Lesson {currentLessonIndex + 1} of {totalLessons}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <HelpCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            {/* Lesson Info */}
            <div className="mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <Badge variant={currentLesson.difficulty === 'beginner' ? 'default' : 'secondary'}>
                  {currentLesson.difficulty}
                </Badge>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{currentLesson.duration} minutes</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{currentLesson.type}</span>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4">{currentLesson.description}</p>
              
              {currentLesson.progress > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Your Progress</span>
                    <span>{currentLesson.progress}%</span>
                  </div>
                  <Progress value={currentLesson.progress} className="h-2" />
                </div>
              )}
            </div>

            {/* Lesson Content */}
            <Card className="mb-6">
              <CardContent className="p-6">
                {currentLesson.type === 'video' && (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <Play className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">Video Player</p>
                    </div>
                  </div>
                )}
                
                <div 
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: currentLesson.content }}
                />
              </CardContent>
            </Card>

            {/* Resources */}
            {currentLesson.resources.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Resources</CardTitle>
                  <CardDescription>Additional materials for this lesson</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentLesson.resources.map((resource, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          {getResourceIcon(resource.type)}
                          <span className="font-medium">{resource.name}</span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadResource(resource)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quiz Info */}
            {currentLesson.type === 'quiz' && currentLesson.quiz && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Quiz Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{currentLesson.quiz.questions}</div>
                      <div className="text-sm text-muted-foreground">Questions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{currentLesson.quiz.timeLimit}</div>
                      <div className="text-sm text-muted-foreground">Minutes</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{currentLesson.quiz.passingScore}%</div>
                      <div className="text-sm text-muted-foreground">Passing Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="max-w-4xl mx-auto p-4">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={goToPreviousLesson}
                disabled={currentLessonIndex === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              <div className="flex items-center space-x-2">
                {!currentLesson.isCompleted && (
                  <Button
                    onClick={markLessonComplete}
                    disabled={isMarkingComplete}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isMarkingComplete ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                        <span>Marking Complete...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </div>
                    )}
                  </Button>
                )}
                
                {currentLesson.isCompleted && (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>

              <Button
                onClick={goToNextLesson}
                disabled={currentLessonIndex === totalLessons - 1}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LessonsPage
