import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { toast } from 'sonner';
import { Users, ArrowRight, Shield, Sparkles } from 'lucide-react';

export const Login = ({ loginType = 'employee' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const getPortalInfo = () => {
    switch (loginType) {
      case 'hr': return { title: 'HR Portal', desc: 'Secure access for HR Management', label: 'HR' };
      case 'manager': return { title: 'Manager Console', desc: 'Team and Project Management', label: 'Manager' };
      case 'admin': return { title: 'Admin System', desc: 'System Configuration Access', label: 'Admin' };
      default: return { title: 'Employee Sign In', desc: 'Access your StaffBase account', label: 'Employee' };
    }
  };

  const portalInfo = getPortalInfo();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allowedDomains = ['@staffbase.com', '@admin.com'];
    const isValidDomain = allowedDomains.some(domain => email.toLowerCase().endsWith(domain));

    if (!isValidDomain) {
      toast.error('Access Denied', {
        description: 'Only @staffbase.com and @admin.com email addresses are allowed.',
      });
      return;
    }

    if (loginType === 'hr' && !email.toLowerCase().includes('hr')) {
      toast.error('Invalid HR Credentials', { description: 'Please use your HR identifier email.' });
      return;
    }
    if (loginType === 'manager' && !email.toLowerCase().includes('manager')) {
      toast.error('Invalid Manager Credentials', { description: 'Please use your Manager identifier email.' });
      return;
    }
    if (loginType === 'admin' && !email.toLowerCase().includes('admin')) {
      toast.error('Invalid Admin Credentials', { description: 'Please use your Admin identifier email.' });
      return;
    }

    const user = await login(email, password);

    if (user?.role === 'hr') {
      navigate('/hr-management');
    } else if (user?.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      { }
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY3NzE0MTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      />

      { }
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/95 via-blue-900/90 to-purple-900/95" />

      { }
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      { }
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        { }
        <div className="hidden lg:block text-white space-y-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-lg shadow-teal-500/50">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl">
              <span className="font-bold">Staff</span>
              <span className="text-teal-400">Base</span>
            </div>
          </div>

          <h1 className="text-5xl leading-tight mb-6">
            Welcome to the Future of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
              Employee Management
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Streamline your HR operations with our comprehensive employee record system.
            Secure, efficient, and designed for modern businesses.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-lg">Secure & Compliant</h3>
                <p className="text-sm text-gray-300">Bank-grade security for your data</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg">Smart Analytics</h3>
                <p className="text-sm text-gray-300">AI-powered insights and reports</p>
              </div>
            </div>
          </div>
        </div>

        { }
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border-white/20 shadow-2xl">
            <CardHeader className="space-y-1 text-center">
              <div className="flex items-center justify-center mb-4 lg:hidden">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/50">
                  <Users className="w-9 h-9 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl">{portalInfo.title}</CardTitle>
              <CardDescription className="text-base">
                {portalInfo.desc}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 text-base"
                  />
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Only @staffbase.com and @admin.com emails allowed</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 text-base"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-sm text-teal-600 hover:text-teal-700 hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-lg shadow-teal-500/30"
                >
                  Sign In
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="text-center mt-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">New to StaffBase? </span>
                  <Link to="/register" className="text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline">
                    Create an account
                  </Link>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-600 dark:text-gray-400">
                <p className="font-medium mb-3">Staff Portals</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {loginType !== 'employee' && <Link to="/login" className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 text-xs text-teal-600 hover:bg-teal-50 transition-colors">Employee</Link>}
                  {loginType !== 'hr' && <Link to="/hr-login" className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 text-xs text-teal-600 hover:bg-teal-50 transition-colors">HR Portal</Link>}
                  {loginType !== 'manager' && <Link to="/manager-login" className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 text-xs text-teal-600 hover:bg-teal-50 transition-colors">Manager</Link>}
                  {loginType !== 'admin' && <Link to="/admin-login" className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 text-xs text-teal-600 hover:bg-teal-50 transition-colors">Admin</Link>}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};


