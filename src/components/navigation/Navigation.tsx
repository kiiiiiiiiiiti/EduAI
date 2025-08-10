import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useAppStore } from '@/stores/appStore'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Menu, 
  X, 
  Home, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  ChevronDown,
  User,
  BarChart3,
  FileText,
  Calendar,
  MessageSquare,
  HelpCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { routes } from '@/routes'

// Navigation item interface
interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: string | number
  children?: Omit<NavItem, 'children'>[]
}

// Main navigation component
export const MainNavigation: React.FC = () => {
  const { user, logout, isStudent, isEducator, isAdmin } = useAuth()
  const { sidebarOpen, toggleSidebar } = useAppStore()
  const location = useLocation()
  const navigate = useNavigate()

  // Navigation items based on user role
  const getNavItems = (): NavItem[] => {
    const baseItems: NavItem[] = [
      {
        label: 'Dashboard',
        href: '/app/dashboard',
        icon: <Home className="h-4 w-4" />,
      },
      {
        label: 'Subjects',
        href: '/app/subjects',
        icon: <BookOpen className="h-4 w-4" />,
      },
    ]

    if (isStudent()) {
      return [
        ...baseItems,
        {
          label: 'My Progress',
          href: '/student/progress',
          icon: <BarChart3 className="h-4 w-4" />,
        },
        {
          label: 'Assignments',
          href: '/student/assignments',
          icon: <FileText className="h-4 w-4" />,
        },
        {
          label: 'Schedule',
          href: '/student/schedule',
          icon: <Calendar className="h-4 w-4" />,
        },
      ]
    }

    if (isEducator()) {
      return [
        ...baseItems,
        {
          label: 'Content Management',
          href: '/educator/content',
          icon: <FileText className="h-4 w-4" />,
        },
        {
          label: 'Students',
          href: '/educator/students',
          icon: <Users className="h-4 w-4" />,
        },
        {
          label: 'Analytics',
          href: '/educator/analytics',
          icon: <BarChart3 className="h-4 w-4" />,
        },
      ]
    }

    if (isAdmin()) {
      return [
        ...baseItems,
        {
          label: 'User Management',
          href: '/admin/users',
          icon: <Users className="h-4 w-4" />,
        },
        {
          label: 'System Settings',
          href: '/admin/system',
          icon: <Settings className="h-4 w-4" />,
        },
      ]
    }

    return baseItems
  }

  const navItems = getNavItems()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav className="bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left side */}
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <Link to="/app/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">EduAI</span>
            </Link>
          </div>

          {/* Center - Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search subjects, lessons..."
                className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
                3
              </Badge>
            </Button>

            {/* User menu */}
            <div className="relative">
              <Button
                variant="ghost"
                className="flex items-center space-x-2 h-10 px-3"
                onClick={() => {/* Toggle user menu */}}
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback>
                    {user?.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                </div>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Sidebar navigation component
export const SidebarNavigation: React.FC = () => {
  const { user, logout, isStudent, isEducator, isAdmin } = useAuth()
  const { sidebarOpen, setSidebarOpen } = useAppStore()
  const location = useLocation()
  const navigate = useNavigate()

  const getNavItems = (): NavItem[] => {
    const baseItems: NavItem[] = [
      {
        label: 'Dashboard',
        href: '/app/dashboard',
        icon: <Home className="h-4 w-4" />,
      },
      {
        label: 'Subjects',
        href: '/app/subjects',
        icon: <BookOpen className="h-4 w-4" />,
      },
    ]

    if (isStudent()) {
      return [
        ...baseItems,
        {
          label: 'My Progress',
          href: '/student/progress',
          icon: <BarChart3 className="h-4 w-4" />,
        },
        {
          label: 'Assignments',
          href: '/student/assignments',
          icon: <FileText className="h-4 w-4" />,
        },
        {
          label: 'Schedule',
          href: '/student/schedule',
          icon: <Calendar className="h-4 w-4" />,
        },
      ]
    }

    if (isEducator()) {
      return [
        ...baseItems,
        {
          label: 'Content Management',
          href: '/educator/content',
          icon: <FileText className="h-4 w-4" />,
        },
        {
          label: 'Students',
          href: '/educator/students',
          icon: <Users className="h-4 w-4" />,
        },
        {
          label: 'Analytics',
          href: '/educator/analytics',
          icon: <BarChart3 className="h-4 w-4" />,
        },
      ]
    }

    if (isAdmin()) {
      return [
        ...baseItems,
        {
          label: 'User Management',
          href: '/admin/users',
          icon: <Users className="h-4 w-4" />,
        },
        {
          label: 'System Settings',
          href: '/admin/system',
          icon: <Settings className="h-4 w-4" />,
        },
      ]
    }

    return baseItems
  }

  const navItems = getNavItems()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 bg-background border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <Link to="/app/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">EduAI</span>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  location.pathname === item.href
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t space-y-2">
            <Link
              to="/app/profile"
              className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <User className="h-4 w-4" />
              <span>Profile</span>
            </Link>
            <Link
              to="/app/settings"
              className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
            <Separator />
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

// Breadcrumb component
interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
  return (
    <nav className={cn('flex items-center space-x-2 text-sm', className)}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span className="text-muted-foreground">/</span>
          )}
          {item.href ? (
            <Link
              to={item.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}

// Auto-generated breadcrumbs hook
export const useBreadcrumbs = () => {
  const location = useLocation()
  const { user } = useAuth()

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = []

    // Add home
    breadcrumbs.push({ label: 'Home', href: '/' })

    // Add app prefix if present
    if (pathSegments[0] === 'app') {
      breadcrumbs.push({ label: 'App', href: '/app/dashboard' })
      pathSegments.shift()
    }

    // Add role-specific prefix
    if (pathSegments[0] === 'student') {
      breadcrumbs.push({ label: 'Student', href: '/student/dashboard' })
      pathSegments.shift()
    } else if (pathSegments[0] === 'educator') {
      breadcrumbs.push({ label: 'Educator', href: '/educator/dashboard' })
      pathSegments.shift()
    } else if (pathSegments[0] === 'admin') {
      breadcrumbs.push({ label: 'Admin', href: '/admin/dashboard' })
      pathSegments.shift()
    }

    // Add remaining segments
    pathSegments.forEach((segment, index) => {
      const isLast = index === pathSegments.length - 1
      const href = isLast ? undefined : `/${pathSegments.slice(0, index + 1).join('/')}`
      
      // Convert segment to readable label
      const label = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

      breadcrumbs.push({ label, href })
    })

    return breadcrumbs
  }

  return generateBreadcrumbs()
}

export default MainNavigation
