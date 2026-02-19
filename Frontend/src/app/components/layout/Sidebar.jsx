import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import {
  LayoutDashboard,
  Users,
  FolderOpen,
  Briefcase,
  ClipboardList,
  Settings,
  UserCircle,
  CalendarCheck,
  Plane,
  TrendingUp,
  CreditCard,
  Activity,
  DollarSign
} from 'lucide-react';
import { cn } from '../ui/utils.js';

const navItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'My Profile',
    path: '/profile',
    icon: UserCircle,
    roles: ['employee', 'hr', 'manager', 'admin'],
  },
  {
    label: 'Documents',
    path: '/documents',
    icon: FolderOpen,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'Employee Directory',
    path: '/directory',
    icon: Users,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'Attendance',
    path: '/attendance',
    icon: CalendarCheck,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'Leaves',
    path: '/leaves',
    icon: Plane,
    roles: ['employee', 'admin', 'hr'],
  },
  {
    label: 'Performance',
    path: '/performance',
    icon: TrendingUp,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'Payroll',
    path: '/payroll',
    icon: CreditCard,
    roles: ['employee', 'manager', 'admin', 'hr'],
  },
  {
    label: 'Payroll Management',
    path: '/payroll-management',
    icon: DollarSign,
    roles: ['admin', 'hr'],
  },
  {
    label: 'HR Management',
    path: '/hr-management',
    icon: Briefcase,
    roles: ['hr', 'admin', 'manager'],
  },
  {
    label: 'Reports & Analytics',
    path: '/reports',
    icon: ClipboardList,
    roles: ['manager', 'admin', 'hr'],
  },
  {
    label: 'Admin Settings',
    path: '/admin',
    icon: Settings,
    roles: ['admin', 'hr', 'manager'],
  },
  {
    label: 'Audit Logs',
    path: '/audit-logs',
    icon: Activity,
    roles: ['admin', 'manager'],
  },
];



export const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const filteredNavItems = navItems.filter((item) => {
    const userRole = user?.role?.toLowerCase() || '';
    return item.roles.includes(userRole);
  });

  return (
    <aside className="h-screen w-64 border-r bg-white dark:bg-gray-900 dark:border-gray-800 flex flex-col">
      <div className="p-6 border-b dark:border-gray-800">
        <h1 className="text-xl tracking-tight text-teal-600 dark:text-teal-400">
          StaffBase
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Employee Record System
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {filteredNavItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          // Add a section header before admin items
          const showAdminHeader = item.path === '/admin' && index > 0;

          return (
            <React.Fragment key={item.path}>
              {showAdminHeader && (
                <div className="px-4 pt-6 pb-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    System Administration
                  </p>
                </div>
              )}
              <Link
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors',
                  isActive
                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            </React.Fragment>
          );
        })}
      </nav>

      <div className="p-4 border-t dark:border-gray-800">
        <div className="flex items-center gap-3 px-4 py-2">
          <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
            <span className="text-sm text-teal-700 dark:text-teal-400">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate text-gray-900 dark:text-white">
              {user?.name}
            </p>
            <p className="text-xs text-teal-600 dark:text-teal-400 truncate">
              {user?.username}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};


