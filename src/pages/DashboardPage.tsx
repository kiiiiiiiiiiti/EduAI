import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  FileText,
  MessageSquare,
  Star,
  Activity,
  Settings
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { routes } from '@/routes'

// Student Dashboard
const StudentDashboard: React.FC = () => {
  const { user } = useAuth()

  const recentActivities = [
    { id: 1, type: 'lesson', title: 'Completed Introduction to Algebra', time: '2 hours ago', icon: CheckCircle },
    { id: 2, type: 'quiz', title: 'Scored 85% on Math Quiz', time: '1 day ago', icon: Award },
    { id: 3, type: 'assignment', title: 'Submitted Essay Assignment', time: '2 days ago', icon: FileText },
  ]

  const upcomingDeadlines = [
    { id: 1, title: 'Physics Lab Report', subject: 'Physics', dueDate: 'Tomorrow', priority: 'high' },
    { id: 2, title: 'Literature Essay', subject: 'English', dueDate: '3 days', priority: 'medium' },
    { id: 3, title: 'Math Problem Set', subject: 'Mathematics', dueDate: '1 week', priority: 'low' },
  ]

  const subjectProgress = [
    { name: 'Mathematics', progress: 75, color: 'bg-blue-500' },
    { name: 'Physics', progress: 60, color: 'bg-green-500' },
    { name: 'English', progress: 85, color: 'bg-purple-500' },
    { name: 'History', progress: 45, color: 'bg-orange-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your learning today.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-sm">
            <Calendar className="h-3 w-3 mr-1" />
            {new Date().toLocaleDateString()}
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+2 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.5h</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Streak</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7 days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>Your progress across all subjects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjectProgress.map((subject) => (
              <div key={subject.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{subject.name}</span>
                  <span className="text-sm text-muted-foreground">{subject.progress}%</span>
                </div>
                <Progress value={subject.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest learning activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="mt-1">
                  <activity.icon className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Deadlines</CardTitle>
          <CardDescription>Don't miss these important dates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingDeadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    deadline.priority === 'high' ? 'bg-red-500' : 
                    deadline.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <p className="font-medium">{deadline.title}</p>
                    <p className="text-sm text-muted-foreground">{deadline.subject}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{deadline.dueDate}</p>
                  <Badge variant={deadline.priority === 'high' ? 'destructive' : 'secondary'}>
                    {deadline.priority}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Educator Dashboard
const EducatorDashboard: React.FC = () => {
  const { user } = useAuth()

  const classStats = [
    { name: 'Total Students', value: 156, change: '+12', icon: Users },
    { name: 'Active Courses', value: 8, change: '+1', icon: BookOpen },
    { name: 'Avg. Performance', value: '78%', change: '+3%', icon: TrendingUp },
    { name: 'Pending Reviews', value: 23, change: '-5', icon: FileText },
  ]

  const recentSubmissions = [
    { id: 1, student: 'Alice Johnson', assignment: 'Algebra Quiz', submitted: '2 hours ago', status: 'pending' },
    { id: 2, student: 'Bob Smith', assignment: 'Physics Lab Report', submitted: '1 day ago', status: 'graded' },
    { id: 3, student: 'Carol Davis', assignment: 'Essay Draft', submitted: '2 days ago', status: 'pending' },
  ]

  const coursePerformance = [
    { name: 'Advanced Mathematics', students: 45, avgScore: 82, completion: 78 },
    { name: 'Physics 101', students: 38, avgScore: 75, completion: 85 },
    { name: 'English Literature', students: 42, avgScore: 88, completion: 92 },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Educator Dashboard</h1>
          <p className="text-muted-foreground">Manage your courses and track student progress.</p>
        </div>
        <Button asChild>
          <Link to="/educator/content">Create New Content</Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {classStats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Course Performance</CardTitle>
            <CardDescription>Overview of your active courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {coursePerformance.map((course) => (
                <div key={course.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-muted-foreground">{course.students} students</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{course.avgScore}% avg</p>
                    <p className="text-sm text-muted-foreground">{course.completion}% complete</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Submissions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
            <CardDescription>Latest student assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{submission.student.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{submission.student}</p>
                      <p className="text-sm text-muted-foreground">{submission.assignment}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{submission.submitted}</p>
                    <Badge variant={submission.status === 'pending' ? 'secondary' : 'default'}>
                      {submission.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/educator/content">
                <FileText className="h-6 w-6 mb-2" />
                Create Content
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/educator/students">
                <Users className="h-6 w-6 mb-2" />
                Manage Students
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/educator/analytics">
                <BarChart3 className="h-6 w-6 mb-2" />
                View Analytics
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <MessageSquare className="h-6 w-6 mb-2" />
              Send Message
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Admin Dashboard
const AdminDashboard: React.FC = () => {
  const { user } = useAuth()

  const systemStats = [
    { name: 'Total Users', value: 1247, change: '+89', icon: Users },
    { name: 'Active Courses', value: 156, change: '+12', icon: BookOpen },
    { name: 'System Uptime', value: '99.9%', change: '+0.1%', icon: Activity },
    { name: 'Storage Used', value: '78%', change: '+5%', icon: BarChart3 },
  ]

  const recentUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'student', joined: '2 hours ago' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'educator', joined: '1 day ago' },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'student', joined: '2 days ago' },
  ]

  const systemAlerts = [
    { id: 1, type: 'warning', message: 'Storage usage approaching limit', time: '1 hour ago' },
    { id: 2, type: 'info', message: 'System backup completed successfully', time: '3 hours ago' },
    { id: 3, type: 'success', message: 'New course content uploaded', time: '5 hours ago' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">System overview and administration tools.</p>
        </div>
        <Button asChild>
          <Link to="/admin/users">Manage Users</Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemStats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest user registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">{user.role}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">{user.joined}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Recent system notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="mt-1">
                    {alert.type === 'warning' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                    {alert.type === 'info' && <MessageSquare className="h-4 w-4 text-blue-500" />}
                    {alert.type === 'success' && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Administrative tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/admin/users">
                <Users className="h-6 w-6 mb-2" />
                Manage Users
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link to="/admin/system">
                <Settings className="h-6 w-6 mb-2" />
                System Settings
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="h-6 w-6 mb-2" />
              View Reports
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Activity className="h-6 w-6 mb-2" />
              System Health
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Main Dashboard Component
export const DashboardPage: React.FC = () => {
  const { isStudent, isEducator, isAdmin } = useAuth()

  if (isStudent()) {
    return <StudentDashboard />
  }

  if (isEducator()) {
    return <EducatorDashboard />
  }

  if (isAdmin()) {
    return <AdminDashboard />
  }

  // Default dashboard for other roles
  return <StudentDashboard />
}

export default DashboardPage
