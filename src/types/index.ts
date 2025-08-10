// User and Authentication Types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'student' | 'educator' | 'admin'
  school?: string
  gradeLevel?: string
  subject?: string
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: number
}

// Educational Content Types
export interface Subject {
  id: string
  name: string
  description: string
  icon: string
  color: string
  topics: Topic[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export interface Topic {
  id: string
  name: string
  description: string
  subjectId: string
  lessons: Lesson[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedDuration: number // in minutes
  prerequisites: string[]
}

export interface Lesson {
  id: string
  title: string
  description: string
  topicId: string
  content: LessonContent[]
  exercises: Exercise[]
  duration: number // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  tags: string[]
}

export interface LessonContent {
  id: string
  type: 'text' | 'video' | 'image' | 'interactive' | 'quiz'
  title: string
  content: string
  order: number
  metadata?: Record<string, any>
}

export interface Exercise {
  id: string
  type: 'multiple-choice' | 'fill-blank' | 'true-false' | 'essay' | 'coding'
  question: string
  options?: string[]
  correctAnswer: string | string[]
  explanation: string
  points: number
  difficulty: 'easy' | 'medium' | 'hard'
}

// Progress and Assessment Types
export interface UserProgress {
  userId: string
  subjectId: string
  topicId?: string
  lessonId?: string
  completed: boolean
  score?: number
  timeSpent: number // in minutes
  lastAccessed: string
  completedAt?: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  subjectId: string
  topicId?: string
  questions: QuizQuestion[]
  timeLimit: number // in minutes
  passingScore: number
  maxAttempts: number
}

export interface QuizQuestion {
  id: string
  type: 'multiple-choice' | 'fill-blank' | 'true-false' | 'essay'
  question: string
  options?: string[]
  correctAnswer: string | string[]
  points: number
  explanation?: string
}

export interface QuizAttempt {
  id: string
  quizId: string
  userId: string
  answers: QuizAnswer[]
  score: number
  timeSpent: number
  completed: boolean
  startedAt: string
  completedAt?: string
}

export interface QuizAnswer {
  questionId: string
  answer: string | string[]
  isCorrect: boolean
  points: number
}

// AI and Chat Types
export interface ChatMessage {
  id: string
  userId: string
  content: string
  type: 'user' | 'ai' | 'system'
  timestamp: string
  metadata?: {
    subjectId?: string
    topicId?: string
    lessonId?: string
    questionType?: string
  }
}

export interface ChatSession {
  id: string
  userId: string
  title: string
  subjectId?: string
  topicId?: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

export interface AIResponse {
  content: string
  suggestions?: string[]
  relatedTopics?: string[]
  confidence: number
  processingTime: number
}

// Analytics and Reporting Types
export interface LearningAnalytics {
  userId: string
  period: 'daily' | 'weekly' | 'monthly' | 'yearly'
  data: {
    subjectsStudied: number
    lessonsCompleted: number
    timeSpent: number
    averageScore: number
    quizzesTaken: number
    weakAreas: string[]
    strongAreas: string[]
  }
  timestamp: string
}

export interface ProgressReport {
  userId: string
  subjectId: string
  period: 'week' | 'month' | 'semester'
  summary: {
    totalLessons: number
    completedLessons: number
    averageScore: number
    timeSpent: number
    improvement: number // percentage
  }
  details: {
    topicProgress: TopicProgress[]
    recentActivity: ActivityLog[]
    recommendations: string[]
  }
  generatedAt: string
}

export interface TopicProgress {
  topicId: string
  topicName: string
  progress: number // percentage
  score: number
  timeSpent: number
  lastAccessed: string
}

export interface ActivityLog {
  id: string
  type: 'lesson_completed' | 'quiz_taken' | 'chat_session' | 'topic_started'
  description: string
  timestamp: string
  metadata?: Record<string, any>
}

// Notification and Communication Types
export interface Notification {
  id: string
  userId: string
  type: 'achievement' | 'reminder' | 'announcement' | 'progress'
  title: string
  message: string
  read: boolean
  actionUrl?: string
  createdAt: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  criteria: string
  points: number
  unlockedAt?: string
}

// UI and Form Types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'select' | 'textarea' | 'checkbox' | 'radio'
  required: boolean
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
    custom?: (value: any) => string | null
  }
  options?: { value: string; label: string }[]
  placeholder?: string
  helpText?: string
}

export interface FormData {
  [key: string]: any
}

export interface FormErrors {
  [key: string]: string
}

// API and Response Types
export interface ApiResponse<T = any> {
  data: T
  message: string
  success: boolean
  errors?: string[]
}

export interface ApiError {
  message: string
  status: number
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Search and Filter Types
export interface SearchFilters {
  subject?: string
  topic?: string
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  duration?: 'short' | 'medium' | 'long'
  tags?: string[]
  dateRange?: {
    start: string
    end: string
  }
}

export interface SearchResult<T> {
  items: T[]
  total: number
  filters: SearchFilters
  suggestions?: string[]
}

// Settings and Preferences Types
export interface UserPreferences {
  userId: string
  theme: 'light' | 'dark' | 'system'
  language: string
  notifications: {
    email: boolean
    push: boolean
    sms: boolean
    achievements: boolean
    reminders: boolean
    announcements: boolean
  }
  learning: {
    autoPlay: boolean
    subtitles: boolean
    playbackSpeed: number
    dailyGoal: number // minutes
    reminderTime: string
  }
  privacy: {
    profileVisibility: 'public' | 'private' | 'friends'
    showProgress: boolean
    allowMessages: boolean
  }
}

// File and Media Types
export interface FileUpload {
  id: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  url: string
  uploadedAt: string
  uploadedBy: string
}

export interface MediaContent {
  id: string
  type: 'image' | 'video' | 'audio' | 'document'
  url: string
  thumbnail?: string
  duration?: number
  size: number
  metadata?: Record<string, any>
}

// Calendar and Scheduling Types
export interface StudySession {
  id: string
  userId: string
  title: string
  description?: string
  subjectId?: string
  topicId?: string
  startTime: string
  endTime: string
  duration: number // in minutes
  completed: boolean
  notes?: string
}

export interface StudyPlan {
  id: string
  userId: string
  title: string
  description: string
  goals: StudyGoal[]
  sessions: StudySession[]
  startDate: string
  endDate: string
  active: boolean
  createdAt: string
}

export interface StudyGoal {
  id: string
  description: string
  targetDate: string
  completed: boolean
  progress: number // percentage
}
