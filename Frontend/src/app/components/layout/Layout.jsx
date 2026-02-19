import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { Navbar } from './Navbar.jsx';
import { Breadcrumbs } from '../Breadcrumbs.jsx';
import { AnimatedBackground } from '../ui/animated-background.jsx';

export const Layout = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) {
      const isDark = JSON.parse(saved);
      if (isDark) {
        document.documentElement.classList.add('dark');
      }
      return isDark;
    }
    return false;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-teal-50/30 to-blue-50/30 dark:from-gray-950 dark:via-gray-950 dark:to-gray-950 relative overflow-hidden">
      {}
      <div className="fixed inset-0 -z-10">
        <AnimatedBackground />
      </div>

      {}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 lg:z-auto
        transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 transition-transform duration-300 ease-in-out
      `}>
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        <div className="px-6 py-3 border-b bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl dark:border-gray-800">
          <Breadcrumbs />
        </div>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};


