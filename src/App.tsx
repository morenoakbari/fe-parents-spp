import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Home from './pages/Home';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Bills from './pages/Bills';
import { authService } from './services/authService';
import type { AuthState, UserProfile, Student, Notification, Bill } from './types/auth';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    isAuthenticated: false,
    loading: true
  });
  const [activePage, setActivePage] = useState<'home' | 'notifications' | 'bills' | 'profile'>('home');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [profileLoading, setProfileLoading] = useState(false);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [billsLoading, setBillsLoading] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const isValid = authService.isTokenValid();
      const token = authService.getToken();
      
      setAuthState({
        token,
        isAuthenticated: isValid,
        loading: false
      });

      if (isValid && token) {
        fetchUserProfile();
        fetchStudents();
        fetchNotifications();
        fetchBills();
      }
    };

    checkAuth();
  }, []);

  const fetchUserProfile = async () => {
    setProfileLoading(true);
    try {
      const result = await authService.getProfile();
      if (result.success) {
        setUserProfile(result.content);
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setProfileLoading(false);
    }
  };

  const fetchStudents = async () => {
    setStudentsLoading(true);
    try {
      const result = await authService.getStudents();
      if (result.success) {
        setStudents(result.content);
      }
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setStudentsLoading(false);
    }
  };

  const fetchNotifications = async () => {
    setNotificationsLoading(true);
    try {
      const result = await authService.getNotifications();
      if (result.success) {
        setNotifications(result.content.data);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setNotificationsLoading(false);
    }
  };

  const fetchBills = async () => {
    setBillsLoading(true);
    try {
      const result = await authService.getBills();
      if (result.success) {
        setBills(result.content.data);
      }
    } catch (error) {
      console.error('Failed to fetch bills:', error);
    } finally {
      setBillsLoading(false);
    }
  };

  const handleLoginSuccess = (token: string) => {
    setAuthState({
      token,
      isAuthenticated: true,
      loading: false
    });
    fetchUserProfile();
    fetchStudents();
    fetchNotifications();
    fetchBills();
  };

  const handleLogout = () => {
    authService.logout();
    setAuthState({
      token: null,
      isAuthenticated: false,
      loading: false
    });
    setUserProfile(null);
    setStudents([]);
    setNotifications([]);
    setBills([]);
  };

  const handleNavChange = (page: string) => {
    setActivePage(page as 'home' | 'notifications' | 'bills' | 'profile');
    
    if (page === 'profile' && (!userProfile || students.length === 0) && authState.isAuthenticated) {
      if (!userProfile) fetchUserProfile();
      if (students.length === 0) fetchStudents();
    }
    
    if (page === 'notifications' && notifications.length === 0 && authState.isAuthenticated) {
      fetchNotifications();
    }

    if (page === 'bills' && bills.length === 0 && authState.isAuthenticated) {
      fetchBills();
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home 
            userProfile={userProfile}
            students={students}
            bills={bills}
            notifications={notifications}
            onNavigate={handleNavChange}
          />
        );
      case 'notifications':
        return (
          <Notifications 
            notifications={notifications}
            notificationsLoading={notificationsLoading}
            onRetry={fetchNotifications}
          />
        );
      case 'bills':
        return (
          <Bills 
            bills={bills}
            billsLoading={billsLoading}
            onRetry={fetchBills}
          />
        );
      case 'profile':
        return (
          <Profile 
            userProfile={userProfile}
            students={students}
            profileLoading={profileLoading}
            studentsLoading={studentsLoading}
            onLogout={handleLogout}
            onRetryProfile={fetchUserProfile}
            onRetryStudents={fetchStudents}
          />
        );
      default:
        return (
          <Home 
            userProfile={userProfile}
            students={students}
            bills={bills}
            notifications={notifications}
            onNavigate={handleNavChange}
          />
        );
    }
  };

  if (authState.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {!authState.isAuthenticated ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
          <main className="flex-1 pb-20">
            {renderContent()}
          </main>

          {/* Bottom Navigation dengan 4 menu */}
          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2">
            <div className="flex justify-around items-center">
              {/* Home Button */}
              <button
                onClick={() => handleNavChange('home')}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  activePage === 'home' 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-xs mt-1">Home</span>
              </button>

              {/* Bills Button */}
              <button
                onClick={() => handleNavChange('bills')}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  activePage === 'bills' 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span className="text-xs mt-1">Tagihan</span>
              </button>

              {/* Notification Button */}
              <button
                onClick={() => handleNavChange('notifications')}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  activePage === 'notifications' 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.24 8.56a5.97 5.97 0 01-3.79 1.17 5.97 5.97 0 01-3.79-1.17M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {notifications.some(n => !n.is_read) && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                  )}
                </div>
                <span className="text-xs mt-1">Notifikasi</span>
              </button>

              {/* Profile Button */}
              <button
                onClick={() => handleNavChange('profile')}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  activePage === 'profile' 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-xs mt-1">Profile</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default App;