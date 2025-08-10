import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { StudentDashboard } from './components/StudentDashboard';
import { EducatorDashboard } from './components/EducatorDashboard';
import { AnalyticsPage } from './components/AnalyticsPage';
import { DemoPage } from './components/DemoPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'student' or 'educator'

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page);
    if (data.user) {
      setUser(data.user);
      setUserType(data.userType);
    }
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    setCurrentPage('landing');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'demo':
        return <DemoPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onNavigate={navigateTo} />;
      case 'student-dashboard':
        return <StudentDashboard user={user} onNavigate={navigateTo} onLogout={logout} />;
      case 'educator-dashboard':
        return <EducatorDashboard user={user} onNavigate={navigateTo} onLogout={logout} />;
      case 'analytics':
        return <AnalyticsPage user={user} userType={userType} onNavigate={navigateTo} onLogout={logout} />;
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {renderCurrentPage()}
    </div>
  );
}