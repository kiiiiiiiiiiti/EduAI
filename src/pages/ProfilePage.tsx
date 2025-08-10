import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  BookOpen, 
  Award, 
  Target, 
  Clock,
  TrendingUp,
  Star,
  Edit,
  Camera,
  Download,
  Share2,
  Settings,
  Bell,
  Shield,
  Palette,
  Globe,
  Activity,
  BarChart3,
  Trophy,
  Medal,
  Certificate,
  GraduationCap
} from 'lucide-react'
import { useToast } from '@/components/Toast'

// Achievement interface
interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ComponentType<any>
  unlockedAt: string
  progress?: number
  maxProgress?: number
  category: 'learning' | 'social' | 'streak' | 'mastery'
}

// Learning stats interface
interface LearningStats {
  totalLessons: number
  completedLessons: number
  totalHours: number
  currentStreak: number
  longestStreak: number
  averageScore: number
  certificates: number
  subjects: number
}

// Mock data
const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: BookOpen,
    unlockedAt: '2024-01-15T10:30:00Z',
    category: 'learning'
  },
  {
    id: '2',
    title: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    icon: Target,
    unlockedAt: '2024-01-22T14:20:00Z',
    category: 'streak'
  },
  {
    id: '3',
    title: 'Subject Master',
    description: 'Complete all lessons in a subject',
    icon: Trophy,
    unlockedAt: '2024-02-01T09:15:00Z',
    category: 'mastery'
  },
  {
    id: '4',
    title: 'Perfect Score',
    description: 'Score 100% on a quiz',
    icon: Star,
    unlockedAt: '2024-02-10T16:45:00Z',
    category: 'learning'
  },
  {
    id: '5',
    title: 'Social Learner',
    description: 'Join 5 study groups',
    icon: Award,
    progress: 3,
    maxProgress: 5,
    category: 'social'
  },
  {
    id: '6',
    title: 'Time Master',
    description: 'Study for 50 total hours',
    icon: Clock,
    progress: 35,
    maxProgress: 50,
    category: 'learning'
  }
]

const mockLearningStats: LearningStats = {
  totalLessons: 48,
  completedLessons: 32,
  totalHours: 35,
  currentStreak: 7,
  longestStreak: 14,
  averageScore: 87,
  certificates: 3,
  subjects: 4
}

const mockRecentActivity = [
  { id: 1, action: 'Completed lesson', subject: 'Calculus', time: '2 hours ago' },
  { id: 2, action: 'Earned certificate', subject: 'Physics', time: '1 day ago' },
  { id: 3, action: 'Joined study group', subject: 'Mathematics', time: '2 days ago' },
  { id: 4, action: 'Achieved perfect score', subject: 'Chemistry Quiz', time: '3 days ago' },
  { id: 5, action: 'Started new subject', subject: 'Computer Science', time: '1 week ago' }
]

export const ProfilePage: React.FC = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  
  const [isEditing, setIsEditing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const unlockedAchievements = mockAchievements.filter(a => a.unlockedAt)
  const lockedAchievements = mockAchievements.filter(a => !a.unlockedAt)
  const completionRate = Math.round((mockLearningStats.completedLessons / mockLearningStats.totalLessons) * 100)

  // Handle profile picture upload
  const handleProfilePictureUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      // Simulate upload
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Profile picture updated successfully!')
    } catch (error) {
      toast.error('Failed to update profile picture')
    } finally {
      setIsUploading(false)
    }
  }

  // Handle profile export
  const handleExportProfile = () => {
    toast.info('Exporting profile data...')
    // Simulate export
    setTimeout(() => {
      toast.success('Profile data exported successfully!')
    }, 2000)
  }

  // Handle profile sharing
  const handleShareProfile = () => {
    if (navigator.share) {
      navigator.share({
        title: `${user?.name}'s Learning Profile`,
        text: `Check out ${user?.name}'s learning journey on EduAI!`,
        url: window.location.href
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success('Profile link copied to clipboard!')
    }
  }

  const getAchievementIcon = (category: string) => {
    switch (category) {
      case 'learning': return <BookOpen className="h-4 w-4" />
      case 'social': return <Award className="h-4 w-4" />
      case 'streak': return <Target className="h-4 w-4" />
      case 'mastery': return <Trophy className="h-4 w-4" />
      default: return <Star className="h-4 w-4" />
    }
  }

  const getAchievementColor = (category: string) => {
    switch (category) {
      case 'learning': return 'bg-blue-100 text-blue-800'
      case 'social': return 'bg-green-100 text-green-800'
      case 'streak': return 'bg-orange-100 text-orange-800'
      case 'mastery': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Profile Picture */}
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-2xl">
                  {user?.name?.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="absolute -bottom-2 -right-2 flex space-x-1">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePictureUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8 w-8 p-0 rounded-full"
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
                    ) : (
                      <Camera className="h-4 w-4" />
                    )}
                  </Button>
                </label>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl font-bold">{user?.name}</h1>
                <Badge variant="outline">{user?.role}</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>{user?.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {new Date(user?.createdAt || '').toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{user?.location || 'Location not set'}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleExportProfile}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={handleShareProfile}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completionRate}%</div>
            <p className="text-xs text-muted-foreground">
              {mockLearningStats.completedLessons} of {mockLearningStats.totalLessons} lessons
            </p>
            <Progress value={completionRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockLearningStats.totalHours}h</div>
            <p className="text-xs text-muted-foreground">
              Total learning time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockLearningStats.currentStreak} days</div>
            <p className="text-xs text-muted-foreground">
              Longest: {mockLearningStats.longestStreak} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockLearningStats.averageScore}%</div>
            <p className="text-xs text-muted-foreground">
              Across all assessments
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest learning activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.subject}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Goals</CardTitle>
                <CardDescription>Your current learning objectives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Complete Calculus Course</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Study 100 Hours</span>
                      <span>35%</span>
                    </div>
                    <Progress value={35} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Earn 5 Certificates</span>
                      <span>60%</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockAchievements.map((achievement) => (
              <Card key={achievement.id} className="relative">
                {achievement.unlockedAt && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-100 text-green-800">
                      <Star className="h-3 w-3 mr-1" />
                      Unlocked
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getAchievementColor(achievement.category)}`}>
                      <achievement.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  {achievement.unlockedAt ? (
                    <p className="text-xs text-muted-foreground">
                      Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  ) : achievement.progress !== undefined ? (
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{achievement.progress}/{achievement.maxProgress}</span>
                      </div>
                      <Progress 
                        value={(achievement.progress / achievement.maxProgress!) * 100} 
                        className="h-2" 
                      />
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Not yet unlocked</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Learning Activity</CardTitle>
              <CardDescription>Your learning activity over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Activity chart will be displayed here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Certificates Tab */}
        <TabsContent value="certificates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: mockLearningStats.certificates }).map((_, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-yellow-100 text-yellow-800">
                      <Certificate className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Certificate #{index + 1}</CardTitle>
                      <CardDescription>Subject Mastery</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Issued: {new Date(Date.now() - index * 86400000).toLocaleDateString()}
                    </p>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ProfilePage
