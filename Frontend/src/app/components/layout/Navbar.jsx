import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Bell, Search, Moon, Sun, LogOut, Menu, MessageCircle, User, Settings, UserCircle } from 'lucide-react';
import { Button } from '../ui/button.jsx';
import { Input } from '../ui/input.jsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu.jsx';
import { Badge } from '../ui/badge.jsx';

export const Navbar = ({ darkMode, toggleDarkMode, onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl dark:border-gray-800 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
          <Menu className="w-5 h-5" />
        </Button>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search employees, documents..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
          {darkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <MessageCircle className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full p-0 flex items-center justify-center bg-teal-500 text-xs">
                5
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Messages</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <span className="text-xs text-blue-700 dark:text-blue-400">JD</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm">Jane Doe</p>
                  <p className="text-xs text-gray-500">Can you review my document?</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 ml-10">10 minutes ago</p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <span className="text-xs text-purple-700 dark:text-purple-400">HR</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm">HR Department</p>
                  <p className="text-xs text-gray-500">Update your profile information</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 ml-10">1 hour ago</p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start p-3 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <span className="text-xs text-green-700 dark:text-green-400">MB</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm">Mike Brown</p>
                  <p className="text-xs text-gray-500">Meeting at 3 PM today</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 ml-10">3 hours ago</p>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-teal-600 cursor-pointer" onClick={() => navigate('/messages')}>
              View All Messages
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
                <span className="text-sm text-teal-700 dark:text-teal-400">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-teal-600 dark:text-teal-400">{user?.username}</p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
              <User className="w-4 h-4 mr-2" />
              View Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/edit-profile')} className="cursor-pointer">
              <UserCircle className="w-4 h-4 mr-2" />
              Edit Profile
            </DropdownMenuItem>

            {user?.role?.toLowerCase() === 'admin' && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-1">Administration</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigate('/admin')} className="cursor-pointer text-teal-600 focus:text-teal-700">
                  <Settings className="w-4 h-4 mr-2" />
                  Admin Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/audit-logs')} className="cursor-pointer text-purple-600 focus:text-purple-700">
                  <Activity className="w-4 h-4 mr-2" />
                  Audit Logs
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
};


