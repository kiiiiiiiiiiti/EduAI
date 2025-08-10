import { z } from 'zod'

// User and Authentication Schemas
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['student', 'educator'], {
    errorMap: () => ({ message: 'Please select a valid role' }),
  }),
  school: z.string().optional(),
  gradeLevel: z.string().optional(),
  subject: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  avatar: z.string().url('Please enter a valid URL').optional(),
  school: z.string().optional(),
  gradeLevel: z.string().optional(),
  subject: z.string().optional(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

// Educational Content Schemas
export const subjectSchema = z.object({
  name: z.string().min(2, 'Subject name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  icon: z.string().min(1, 'Icon is required'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Please enter a valid hex color'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
})

export const topicSchema = z.object({
  name: z.string().min(2, 'Topic name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  subjectId: z.string().min(1, 'Subject is required'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedDuration: z.number().min(1, 'Duration must be at least 1 minute'),
  prerequisites: z.array(z.string()).optional(),
})

export const lessonSchema = z.object({
  title: z.string().min(2, 'Lesson title must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  topicId: z.string().min(1, 'Topic is required'),
  duration: z.number().min(1, 'Duration must be at least 1 minute'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  tags: z.array(z.string()).optional(),
})

export const exerciseSchema = z.object({
  type: z.enum(['multiple-choice', 'fill-blank', 'true-false', 'essay', 'coding']),
  question: z.string().min(5, 'Question must be at least 5 characters'),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([z.string(), z.array(z.string())]),
  explanation: z.string().min(5, 'Explanation must be at least 5 characters'),
  points: z.number().min(1, 'Points must be at least 1'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
})

// Quiz Schemas
export const quizSchema = z.object({
  title: z.string().min(2, 'Quiz title must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  subjectId: z.string().min(1, 'Subject is required'),
  topicId: z.string().optional(),
  timeLimit: z.number().min(1, 'Time limit must be at least 1 minute'),
  passingScore: z.number().min(0).max(100, 'Passing score must be between 0 and 100'),
  maxAttempts: z.number().min(1, 'Max attempts must be at least 1'),
})

export const quizQuestionSchema = z.object({
  type: z.enum(['multiple-choice', 'fill-blank', 'true-false', 'essay']),
  question: z.string().min(5, 'Question must be at least 5 characters'),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([z.string(), z.array(z.string())]),
  points: z.number().min(1, 'Points must be at least 1'),
  explanation: z.string().optional(),
})

// Chat Schemas
export const chatMessageSchema = z.object({
  content: z.string().min(1, 'Message cannot be empty'),
  type: z.enum(['user', 'ai', 'system']),
  metadata: z.object({
    subjectId: z.string().optional(),
    topicId: z.string().optional(),
    lessonId: z.string().optional(),
    questionType: z.string().optional(),
  }).optional(),
})

export const chatSessionSchema = z.object({
  title: z.string().min(1, 'Session title is required'),
  subjectId: z.string().optional(),
  topicId: z.string().optional(),
})

// Search and Filter Schemas
export const searchFiltersSchema = z.object({
  subject: z.string().optional(),
  topic: z.string().optional(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  duration: z.enum(['short', 'medium', 'long']).optional(),
  tags: z.array(z.string()).optional(),
  dateRange: z.object({
    start: z.string().datetime(),
    end: z.string().datetime(),
  }).optional(),
})

// Study Plan Schemas
export const studySessionSchema = z.object({
  title: z.string().min(2, 'Session title must be at least 2 characters'),
  description: z.string().optional(),
  subjectId: z.string().optional(),
  topicId: z.string().optional(),
  startTime: z.string().datetime('Please enter a valid start time'),
  endTime: z.string().datetime('Please enter a valid end time'),
  notes: z.string().optional(),
})

export const studyPlanSchema = z.object({
  title: z.string().min(2, 'Plan title must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  startDate: z.string().datetime('Please enter a valid start date'),
  endDate: z.string().datetime('Please enter a valid end date'),
})

export const studyGoalSchema = z.object({
  description: z.string().min(5, 'Goal description must be at least 5 characters'),
  targetDate: z.string().datetime('Please enter a valid target date'),
})

// File Upload Schemas
export const fileUploadSchema = z.object({
  file: z.instanceof(File, { message: 'Please select a file' }),
  maxSize: z.number().optional(), // in bytes
  allowedTypes: z.array(z.string()).optional(),
})

// Notification Schemas
export const notificationSchema = z.object({
  type: z.enum(['achievement', 'reminder', 'announcement', 'progress']),
  title: z.string().min(2, 'Title must be at least 2 characters'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
  actionUrl: z.string().url().optional(),
})

// User Preferences Schemas
export const userPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  language: z.string().min(2, 'Language code must be at least 2 characters'),
  notifications: z.object({
    email: z.boolean(),
    push: z.boolean(),
    sms: z.boolean(),
    achievements: z.boolean(),
    reminders: z.boolean(),
    announcements: z.boolean(),
  }),
  learning: z.object({
    autoPlay: z.boolean(),
    subtitles: z.boolean(),
    playbackSpeed: z.number().min(0.5).max(2),
    dailyGoal: z.number().min(1).max(480), // 1 minute to 8 hours
    reminderTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please enter a valid time (HH:MM)'),
  }),
  privacy: z.object({
    profileVisibility: z.enum(['public', 'private', 'friends']),
    showProgress: z.boolean(),
    allowMessages: z.boolean(),
  }),
})

// Form Field Schemas
export const formFieldSchema = z.object({
  name: z.string().min(1, 'Field name is required'),
  label: z.string().min(1, 'Field label is required'),
  type: z.enum(['text', 'email', 'password', 'select', 'textarea', 'checkbox', 'radio']),
  required: z.boolean(),
  validation: z.object({
    minLength: z.number().min(0).optional(),
    maxLength: z.number().min(1).optional(),
    pattern: z.string().optional(),
  }).optional(),
  options: z.array(z.object({
    value: z.string(),
    label: z.string(),
  })).optional(),
  placeholder: z.string().optional(),
  helpText: z.string().optional(),
})

// Utility validation functions
export const validateEmail = (email: string): boolean => {
  return loginSchema.shape.email.safeParse(email).success
}

export const validatePassword = (password: string): boolean => {
  return loginSchema.shape.password.safeParse(password).success
}

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const validateFileSize = (file: File, maxSize: number): boolean => {
  return file.size <= maxSize
}

export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type)
}

// Export all schemas
export const schemas = {
  login: loginSchema,
  register: registerSchema,
  updateProfile: updateProfileSchema,
  changePassword: changePasswordSchema,
  subject: subjectSchema,
  topic: topicSchema,
  lesson: lessonSchema,
  exercise: exerciseSchema,
  quiz: quizSchema,
  quizQuestion: quizQuestionSchema,
  chatMessage: chatMessageSchema,
  chatSession: chatSessionSchema,
  searchFilters: searchFiltersSchema,
  studySession: studySessionSchema,
  studyPlan: studyPlanSchema,
  studyGoal: studyGoalSchema,
  fileUpload: fileUploadSchema,
  notification: notificationSchema,
  userPreferences: userPreferencesSchema,
  formField: formFieldSchema,
}
