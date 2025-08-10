import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  Users, 
  Star,
  Play,
  CheckCircle,
  Lock,
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { routes } from '@/routes'

// Subject interface
interface Subject {
  id: string
  name: string
  description: string
  image: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: string
  lessons: number
  students: number
  rating: number
  progress?: number
  isEnrolled?: boolean
  isLocked?: boolean
  instructor: {
    name: string
    avatar: string
  }
  tags: string[]
}

// Mock data
const subjects: Subject[] = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    description: 'Master calculus, linear algebra, and mathematical analysis with interactive lessons and real-world applications.',
    image: '/api/placeholder/400/200',
    category: 'Mathematics',
    difficulty: 'advanced',
    duration: '12 weeks',
    lessons: 48,
    students: 1247,
    rating: 4.8,
    progress: 75,
    isEnrolled: true,
    instructor: {
      name: 'Dr. Sarah Chen',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Calculus', 'Linear Algebra', 'Analysis']
  },
  {
    id: '2',
    name: 'Physics Fundamentals',
    description: 'Explore the fundamental principles of physics through hands-on experiments and theoretical concepts.',
    image: '/api/placeholder/400/200',
    category: 'Science',
    difficulty: 'intermediate',
    duration: '10 weeks',
    lessons: 36,
    students: 892,
    rating: 4.6,
    progress: 45,
    isEnrolled: true,
    instructor: {
      name: 'Prof. Michael Rodriguez',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Mechanics', 'Thermodynamics', 'Waves']
  },
  {
    id: '3',
    name: 'English Literature',
    description: 'Discover classic and contemporary literature through critical analysis and creative writing exercises.',
    image: '/api/placeholder/400/200',
    category: 'Humanities',
    difficulty: 'intermediate',
    duration: '8 weeks',
    lessons: 32,
    students: 567,
    rating: 4.7,
    isEnrolled: false,
    instructor: {
      name: 'Dr. Emily Watson',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Classics', 'Poetry', 'Drama']
  },
  {
    id: '4',
    name: 'Computer Science',
    description: 'Learn programming fundamentals, algorithms, and software development best practices.',
    image: '/api/placeholder/400/200',
    category: 'Technology',
    difficulty: 'beginner',
    duration: '14 weeks',
    lessons: 52,
    students: 2156,
    rating: 4.9,
    isLocked: true,
    instructor: {
      name: 'Prof. David Kim',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Programming', 'Algorithms', 'Web Development']
  },
  {
    id: '5',
    name: 'World History',
    description: 'Journey through time to understand major historical events and their impact on modern society.',
    image: '/api/placeholder/400/200',
    category: 'Humanities',
    difficulty: 'beginner',
    duration: '12 weeks',
    lessons: 44,
    students: 734,
    rating: 4.5,
    isEnrolled: false,
    instructor: {
      name: 'Dr. James Thompson',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Ancient Civilizations', 'Modern Era', 'Global Politics']
  },
  {
    id: '6',
    name: 'Chemistry Lab',
    description: 'Hands-on laboratory experience with chemical reactions, molecular structures, and analytical techniques.',
    image: '/api/placeholder/400/200',
    category: 'Science',
    difficulty: 'intermediate',
    duration: '6 weeks',
    lessons: 24,
    students: 423,
    rating: 4.4,
    isEnrolled: false,
    instructor: {
      name: 'Dr. Lisa Park',
      avatar: '/api/placeholder/40/40'
    },
    tags: ['Organic Chemistry', 'Analytical Methods', 'Lab Safety']
  }
]

// Categories for filtering
const categories = ['All', 'Mathematics', 'Science', 'Humanities', 'Technology']

// Difficulty levels
const difficulties = ['All', 'beginner', 'intermediate', 'advanced']

export const SubjectsPage: React.FC = () => {
  const { isStudent, isEducator } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Filter subjects based on search and filters
  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'All' || subject.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'All' || subject.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Subjects</h1>
          <p className="text-muted-foreground">
            Explore our comprehensive collection of subjects and courses
          </p>
        </div>
        {isEducator() && (
          <Button asChild>
            <Link to="/educator/content">Create Subject</Link>
          </Button>
        )}
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search subjects, topics, or instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-input rounded-md bg-background text-sm"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 border border-input rounded-md bg-background text-sm"
          >
            {difficulties.map(difficulty => (
              <option key={difficulty} value={difficulty}>
                {difficulty === 'All' ? 'All Levels' : getDifficultyLabel(difficulty)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredSubjects.length} subject{filteredSubjects.length !== 1 ? 's' : ''} found
        </p>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            List
          </Button>
        </div>
      </div>

      {/* Subjects Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <Card key={subject.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={subject.image}
                  alt={subject.name}
                  className="w-full h-48 object-cover"
                />
                {subject.isLocked && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Lock className="h-8 w-8 text-white" />
                  </div>
                )}
                {subject.isEnrolled && (
                  <Badge className="absolute top-2 right-2 bg-green-500">
                    Enrolled
                  </Badge>
                )}
                <Badge 
                  className={`absolute top-2 left-2 ${getDifficultyColor(subject.difficulty)}`}
                >
                  {getDifficultyLabel(subject.difficulty)}
                </Badge>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">
                      {subject.description}
                    </CardDescription>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={subject.instructor.avatar} />
                    <AvatarFallback>{subject.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">{subject.instructor.name}</span>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                {/* Progress for enrolled subjects */}
                {subject.isEnrolled && subject.progress !== undefined && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{subject.progress}%</span>
                    </div>
                    <Progress value={subject.progress} className="h-2" />
                  </div>
                )}
                
                {/* Subject stats */}
                <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="font-medium">{subject.duration}</div>
                    <div className="text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="font-medium">{subject.lessons}</div>
                    <div className="text-muted-foreground">Lessons</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="font-medium">{subject.students}</div>
                    <div className="text-muted-foreground">Students</div>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(subject.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {subject.rating} ({subject.students} students)
                  </span>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {subject.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {/* Action Button */}
                <Button 
                  className="w-full" 
                  disabled={subject.isLocked}
                  asChild={!subject.isLocked}
                >
                  {subject.isLocked ? (
                    <span>Coming Soon</span>
                  ) : subject.isEnrolled ? (
                    <Link to={routes.app.subject(subject.id)}>
                      Continue Learning
                    </Link>
                  ) : (
                    <Link to={routes.app.subject(subject.id)}>
                      Enroll Now
                    </Link>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSubjects.map((subject) => (
            <Card key={subject.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={subject.image}
                    alt={subject.name}
                    className="w-32 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{subject.name}</h3>
                        <p className="text-muted-foreground mt-1 line-clamp-2">
                          {subject.description}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getDifficultyColor(subject.difficulty)}>
                          {getDifficultyLabel(subject.difficulty)}
                        </Badge>
                        {subject.isEnrolled && (
                          <Badge className="bg-green-500">Enrolled</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{subject.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{subject.lessons} lessons</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{subject.students} students</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span>{subject.rating}</span>
                      </div>
                    </div>
                    
                    {subject.isEnrolled && subject.progress !== undefined && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{subject.progress}%</span>
                        </div>
                        <Progress value={subject.progress} className="h-2" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <Button 
                      disabled={subject.isLocked}
                      asChild={!subject.isLocked}
                    >
                      {subject.isLocked ? (
                        <span>Coming Soon</span>
                      ) : subject.isEnrolled ? (
                        <Link to={routes.app.subject(subject.id)}>
                          Continue
                        </Link>
                      ) : (
                        <Link to={routes.app.subject(subject.id)}>
                          Enroll
                        </Link>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredSubjects.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No subjects found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('All')
                setSelectedDifficulty('All')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default SubjectsPage
