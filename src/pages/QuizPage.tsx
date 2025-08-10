import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  BarChart3,
  Award,
  Target,
  BookOpen,
  Timer,
  Eye,
  EyeOff
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { routes } from '@/routes'
import { useToast } from '@/components/Toast'

// Question types
type QuestionType = 'multiple-choice' | 'multiple-select' | 'true-false' | 'short-answer' | 'essay'

// Question interface
interface Question {
  id: string
  type: QuestionType
  question: string
  options?: string[]
  correctAnswer: string | string[]
  explanation?: string
  points: number
  timeLimit?: number // in seconds
}

// Quiz interface
interface Quiz {
  id: string
  title: string
  description: string
  subject: string
  topic: string
  questions: Question[]
  timeLimit: number // total time in minutes
  passingScore: number
  maxAttempts: number
  isRandomized: boolean
  showResults: boolean
  allowReview: boolean
}

// Mock quiz data
const mockQuiz: Quiz = {
  id: '1',
  title: 'Calculus Fundamentals Quiz',
  description: 'Test your understanding of basic calculus concepts including limits, derivatives, and integrals.',
  subject: 'Mathematics',
  topic: 'Calculus',
  questions: [
    {
      id: '1',
      type: 'multiple-choice',
      question: 'What is the derivative of f(x) = x²?',
      options: ['x', '2x', 'x²', '2x²'],
      correctAnswer: '2x',
      explanation: 'The derivative of x² is 2x using the power rule: d/dx(xⁿ) = nxⁿ⁻¹',
      points: 10
    },
    {
      id: '2',
      type: 'multiple-select',
      question: 'Which of the following are true about limits?',
      options: [
        'Limits can exist even if the function is not defined at that point',
        'Limits are always unique',
        'Limits follow algebraic properties',
        'All functions have limits at every point'
      ],
      correctAnswer: ['Limits can exist even if the function is not defined at that point', 'Limits are always unique', 'Limits follow algebraic properties'],
      explanation: 'Limits can exist at points where functions are not defined, they are unique when they exist, and they follow algebraic properties. However, not all functions have limits at every point.',
      points: 15
    },
    {
      id: '3',
      type: 'true-false',
      question: 'The derivative of a constant function is always zero.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'The derivative of any constant function f(x) = c is f\'(x) = 0, since the rate of change of a constant is zero.',
      points: 5
    },
    {
      id: '4',
      type: 'short-answer',
      question: 'What is the limit of f(x) = (x² - 1)/(x - 1) as x approaches 1?',
      correctAnswer: '2',
      explanation: 'Using L\'Hôpital\'s rule or factoring, we can find that the limit is 2.',
      points: 10
    },
    {
      id: '5',
      type: 'essay',
      question: 'Explain the geometric interpretation of the derivative and provide an example.',
      correctAnswer: 'The derivative at a point represents the slope of the tangent line to the curve at that point. For example, if f(x) = x², then f\'(x) = 2x, so at x = 1, the slope of the tangent line is 2.',
      points: 20
    }
  ],
  timeLimit: 30,
  passingScore: 70,
  maxAttempts: 3,
  isRandomized: false,
  showResults: true,
  allowReview: true
}

// Quiz states
type QuizState = 'instructions' | 'in-progress' | 'completed' | 'review'

export const QuizPage: React.FC = () => {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { toast } = useToast()

  // Quiz state
  const [quizState, setQuizState] = useState<QuizState>('instructions')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [timeRemaining, setTimeRemaining] = useState(mockQuiz.timeLimit * 60) // in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [showTimer, setShowTimer] = useState(true)
  const [results, setResults] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = mockQuiz.questions[currentQuestionIndex]
  const totalQuestions = mockQuiz.questions.length
  const answeredQuestions = Object.keys(answers).length

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false)
            handleSubmitQuiz()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isTimerRunning, timeRemaining])

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Start quiz
  const startQuiz = () => {
    setQuizState('in-progress')
    setIsTimerRunning(true)
    toast.info('Quiz started!', {
      description: `You have ${mockQuiz.timeLimit} minutes to complete the quiz.`
    })
  }

  // Handle answer changes
  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  // Navigation
  const goToQuestion = (index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentQuestionIndex(index)
    }
  }

  const goToNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      goToQuestion(currentQuestionIndex + 1)
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      goToQuestion(currentQuestionIndex - 1)
    }
  }

  // Submit quiz
  const handleSubmitQuiz = async () => {
    setIsSubmitting(true)
    setIsTimerRunning(false)

    try {
      // Calculate results
      let totalPoints = 0
      let earnedPoints = 0
      const questionResults: any[] = []

      mockQuiz.questions.forEach(question => {
        totalPoints += question.points
        const userAnswer = answers[question.id]
        let isCorrect = false
        let pointsEarned = 0

        switch (question.type) {
          case 'multiple-choice':
          case 'true-false':
            isCorrect = userAnswer === question.correctAnswer
            break
          case 'multiple-select':
            isCorrect = Array.isArray(userAnswer) && 
                       Array.isArray(question.correctAnswer) &&
                       userAnswer.length === question.correctAnswer.length &&
                       userAnswer.every(ans => question.correctAnswer.includes(ans))
            break
          case 'short-answer':
            isCorrect = userAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()
            break
          case 'essay':
            // For essay questions, we'll give partial credit based on content
            isCorrect = userAnswer && userAnswer.length > 50
            break
        }

        if (isCorrect) {
          pointsEarned = question.points
          earnedPoints += question.points
        }

        questionResults.push({
          questionId: question.id,
          userAnswer,
          correctAnswer: question.correctAnswer,
          isCorrect,
          pointsEarned,
          maxPoints: question.points
        })
      })

      const score = Math.round((earnedPoints / totalPoints) * 100)
      const passed = score >= mockQuiz.passingScore

      const quizResults = {
        score,
        earnedPoints,
        totalPoints,
        passed,
        timeTaken: mockQuiz.timeLimit * 60 - timeRemaining,
        questionResults,
        completedAt: new Date().toISOString()
      }

      setResults(quizResults)
      setQuizState('completed')

      // Show result toast
      if (passed) {
        toast.success('Quiz completed!', {
          description: `Congratulations! You scored ${score}% and passed the quiz.`
        })
      } else {
        toast.warning('Quiz completed', {
          description: `You scored ${score}%. You need ${mockQuiz.passingScore}% to pass.`
        })
      }

    } catch (error) {
      toast.error('Failed to submit quiz')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render question based on type
  const renderQuestion = (question: Question) => {
    const userAnswer = answers[question.id]

    switch (question.type) {
      case 'multiple-choice':
      case 'true-false':
        return (
          <RadioGroup
            value={userAnswer || ''}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
          >
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                <label htmlFor={`${question.id}-${index}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {option}
                </label>
              </div>
            ))}
          </RadioGroup>
        )

      case 'multiple-select':
        return (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Checkbox
                  id={`${question.id}-${index}`}
                  checked={Array.isArray(userAnswer) && userAnswer.includes(option)}
                  onCheckedChange={(checked) => {
                    const currentAnswers = Array.isArray(userAnswer) ? userAnswer : []
                    const newAnswers = checked
                      ? [...currentAnswers, option]
                      : currentAnswers.filter(ans => ans !== option)
                    handleAnswerChange(question.id, newAnswers)
                  }}
                />
                <label htmlFor={`${question.id}-${index}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {option}
                </label>
              </div>
            ))}
          </div>
        )

      case 'short-answer':
        return (
          <Input
            value={userAnswer || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Enter your answer..."
            className="max-w-md"
          />
        )

      case 'essay':
        return (
          <Textarea
            value={userAnswer || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Write your answer here..."
            className="min-h-[200px]"
          />
        )

      default:
        return null
    }
  }

  // Instructions screen
  if (quizState === 'instructions') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{mockQuiz.title}</CardTitle>
            <CardDescription>{mockQuiz.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Quiz Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Questions:</span>
                    <span>{totalQuestions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Time Limit:</span>
                    <span>{mockQuiz.timeLimit} minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Passing Score:</span>
                    <span>{mockQuiz.passingScore}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Max Attempts:</span>
                    <span>{mockQuiz.maxAttempts}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Instructions</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Read each question carefully before answering</li>
                  <li>• You can navigate between questions using the navigation buttons</li>
                  <li>• The timer will automatically submit the quiz when time runs out</li>
                  <li>• You can review your answers before submitting</li>
                  <li>• Once submitted, you cannot change your answers</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <Button variant="outline" asChild>
                <Link to={routes.app.subjects}>Back to Subjects</Link>
              </Button>
              <Button onClick={startQuiz} className="bg-green-600 hover:bg-green-700">
                <Play className="h-4 w-4 mr-2" />
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Quiz in progress
  if (quizState === 'in-progress') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{mockQuiz.title}</h1>
            <p className="text-muted-foreground">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTimer(!showTimer)}
            >
              {showTimer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            
            {showTimer && (
              <div className="flex items-center space-x-2 px-3 py-2 bg-muted rounded-lg">
                <Timer className="h-4 w-4" />
                <span className="font-mono font-medium">
                  {formatTime(timeRemaining)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Answered</span>
                    <span>{answeredQuestions}/{totalQuestions}</span>
                  </div>
                  <Progress value={(answeredQuestions / totalQuestions) * 100} className="h-2" />
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {mockQuiz.questions.map((_, index) => (
                    <Button
                      key={index}
                      variant={index === currentQuestionIndex ? 'default' : 'outline'}
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => goToQuestion(index)}
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      Question {currentQuestionIndex + 1}
                    </CardTitle>
                    <CardDescription>
                      {currentQuestion.type.replace('-', ' ').toUpperCase()} • {currentQuestion.points} points
                    </CardDescription>
                  </div>
                  <Badge variant="outline">
                    {currentQuestion.timeLimit ? `${currentQuestion.timeLimit}s` : 'No limit'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose prose-sm max-w-none">
                  <p className="text-lg">{currentQuestion.question}</p>
                </div>

                <div className="space-y-4">
                  {renderQuestion(currentQuestion)}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={goToPreviousQuestion}
                    disabled={currentQuestionIndex === 0}
                  >
                    Previous
                  </Button>

                  <div className="flex items-center space-x-2">
                    {currentQuestionIndex === totalQuestions - 1 ? (
                      <Button
                        onClick={handleSubmitQuiz}
                        disabled={isSubmitting}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
                      </Button>
                    ) : (
                      <Button onClick={goToNextQuestion}>
                        Next
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Results screen
  if (quizState === 'completed' && results) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader>
            <div className="text-center">
              <div className="mb-4">
                {results.passed ? (
                  <Award className="h-16 w-16 text-green-500 mx-auto" />
                ) : (
                  <Target className="h-16 w-16 text-orange-500 mx-auto" />
                )}
              </div>
              <CardTitle className="text-2xl">
                {results.passed ? 'Congratulations!' : 'Quiz Completed'}
              </CardTitle>
              <CardDescription>
                {results.passed 
                  ? 'You have successfully passed the quiz!'
                  : 'You need to score higher to pass this quiz.'
                }
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Score Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold">{results.score}%</div>
                <div className="text-sm text-muted-foreground">Score</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold">{results.earnedPoints}/{results.totalPoints}</div>
                <div className="text-sm text-muted-foreground">Points</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold">{formatTime(results.timeTaken)}</div>
                <div className="text-sm text-muted-foreground">Time Taken</div>
              </div>
            </div>

            {/* Question Review */}
            {mockQuiz.allowReview && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Question Review</h3>
                {results.questionResults.map((result: any, index: number) => {
                  const question = mockQuiz.questions.find(q => q.id === result.questionId)
                  if (!question) return null

                  return (
                    <Card key={result.questionId} className="border-l-4 border-l-green-500">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Question {index + 1}</span>
                            {result.isCorrect ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                          <Badge variant="outline">
                            {result.pointsEarned}/{result.maxPoints} points
                          </Badge>
                        </div>
                        
                        <p className="text-sm mb-2">{question.question}</p>
                        
                        <div className="text-xs space-y-1">
                          <div>
                            <span className="font-medium">Your Answer:</span> {result.userAnswer || 'No answer'}
                          </div>
                          <div>
                            <span className="font-medium">Correct Answer:</span> {Array.isArray(result.correctAnswer) ? result.correctAnswer.join(', ') : result.correctAnswer}
                          </div>
                          {question.explanation && (
                            <div className="mt-2 p-2 bg-muted rounded">
                              <span className="font-medium">Explanation:</span> {question.explanation}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <Button variant="outline" asChild>
                <Link to={routes.app.subjects}>Back to Subjects</Link>
              </Button>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => window.location.reload()}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake Quiz
                </Button>
                <Button asChild>
                  <Link to={routes.app.dashboard}>Go to Dashboard</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return null
}

export default QuizPage
