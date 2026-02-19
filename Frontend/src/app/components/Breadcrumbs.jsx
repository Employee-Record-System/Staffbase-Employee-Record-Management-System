import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const breadcrumbNameMap = {
    dashboard: 'Dashboard',
    profile: 'My Profile',
    'edit-profile': 'Edit Profile',
    documents: 'Documents',
    directory: 'Employee Directory',
    employee: 'Employee',
    'hr-management': 'HR Management',
    reports: 'Reports & Analytics',
    admin: 'Admin Settings',
    features: 'Features',
    pricing: 'Pricing',
    security: 'Security',
    roadmap: 'Roadmap',
    about: 'About Us',
    careers: 'Careers',
    blog: 'Blog',
    contact: 'Contact',
    'help-center': 'Help Center',
    documentation: 'Documentation',
    'api-reference': 'API Reference',
    community: 'Community',
    messages: 'Messages',
  };

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
      <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">
        Home
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        return (
          <div key={`${name}-${index}`} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            {isLast ? (
              <span className="text-gray-900 dark:text-white">
                {breadcrumbNameMap[name] || name}
              </span>
            ) : (
              <Link
                to={routeTo}
                className="hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                {breadcrumbNameMap[name] || name}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};


