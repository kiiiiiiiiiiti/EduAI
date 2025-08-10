import React from 'react'
import { Outlet } from 'react-router-dom'
import { MainNavigation } from '@/components/navigation/Navigation'
import { SidebarNavigation } from '@/components/navigation/Navigation'
import { Breadcrumbs, useBreadcrumbs } from '@/components/navigation/Navigation'
import { useAppStore } from '@/stores/appStore'
import { cn } from '@/lib/utils'

export const AppLayout: React.FC = () => {
  const { sidebarOpen } = useAppStore()
  const breadcrumbs = useBreadcrumbs()

  return (
    <div className="min-h-screen bg-background">
      {/* Main Navigation */}
      <MainNavigation />
      
      <div className="flex">
        {/* Sidebar */}
        <SidebarNavigation />
        
        {/* Main Content */}
        <main className={cn(
          'flex-1 transition-all duration-200 ease-in-out',
          'lg:ml-0', // No margin on large screens since sidebar is static
          sidebarOpen ? 'ml-64' : 'ml-0' // Margin when sidebar is open on mobile
        )}>
          {/* Breadcrumbs */}
          <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 py-3">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          </div>
          
          {/* Page Content */}
          <div className="container mx-auto px-4 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
