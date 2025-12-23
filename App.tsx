
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import { PageType, Registration } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(PageType.LANDING);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/admin') {
        setCurrentPage(isLoggedIn ? PageType.ADMIN : PageType.LOGIN);
      } else {
        setCurrentPage(PageType.LANDING);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    // Initialize stats
    const stats = localStorage.getItem('site_stats');
    if (!stats) {
      localStorage.setItem('site_stats', JSON.stringify({ views: 0, registrations: 0 }));
    }
    
    // Count views
    if (window.location.hash !== '#/admin') {
        const currentStats = JSON.parse(localStorage.getItem('site_stats') || '{}');
        localStorage.setItem('site_stats', JSON.stringify({ ...currentStats, views: (currentStats.views || 0) + 1 }));
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isLoggedIn]);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsLoggedIn(true);
      window.location.hash = '#/admin';
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    window.location.hash = '#/';
  };

  return (
    <div className="min-h-screen">
      {currentPage === PageType.LANDING && <LandingPage />}
      {currentPage === PageType.LOGIN && <Login onLogin={handleLogin} />}
      {currentPage === PageType.ADMIN && <AdminDashboard onLogout={handleLogout} />}
    </div>
  );
};

export default App;
