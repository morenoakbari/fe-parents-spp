import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  onNavChange?: (page: string) => void;
  activePage?: string;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  showBottomNav = false,
  onNavChange,
  activePage = 'home'
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      {/* Top Header - Only show when not in bottom nav mode */}
      {!showBottomNav && (
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-xl font-bold text-white text-center">
              SPP Mobile
            </h1>
          </div>
        </header>
      )}
      
      {/* Main Content */}
      <main className={`flex-1 ${showBottomNav ? 'pb-16' : ''}`}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2">
          <div className="flex justify-around items-center">
            {/* Home Button */}
            <button
              onClick={() => onNavChange?.('home')}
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

            {/* Notification Button */}
            <button
              onClick={() => onNavChange?.('notifications')}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                activePage === 'notifications' 
                  ? 'text-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.24 8.56a5.97 5.97 0 01-3.79 1.17 5.97 5.97 0 01-3.79-1.17M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs mt-1">Notifikasi</span>
            </button>

            {/* Profile Button */}
            <button
              onClick={() => onNavChange?.('profile')}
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
      )}
    </div>
  );
};

export default Layout;