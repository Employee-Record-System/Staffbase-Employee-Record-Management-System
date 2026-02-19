import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';
import { Card, CardContent } from '../components/ui/card.jsx';
import { Users, FileText, Shield, BarChart3, Clock, CheckCircle, TrendingUp, Award, Moon, Sun, ArrowRight, Star, Zap, Target, Globe } from 'lucide-react';

export const Homepage = ({ darkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Users,
      title: 'Employee Management',
      description: 'Complete employee lifecycle management from onboarding to exit',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: FileText,
      title: 'Document Management',
      description: 'Secure storage and management of employee documents',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Comprehensive insights and analytics for HR decisions',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Shield,
      title: 'Role-Based Access',
      description: 'Secure access control for different user roles',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Clock,
      title: 'Attendance Tracking',
      description: 'Monitor employee attendance and leave management',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Award,
      title: 'Performance Reviews',
      description: 'Track and manage employee performance evaluations',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  const stats = [
    { value: '1000+', label: 'Employees Managed', icon: Users },
    { value: '50+', label: 'Departments', icon: Target },
    { value: '99.9%', label: 'Uptime', icon: Zap },
    { value: '24/7', label: 'Support', icon: Globe },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'HR Director',
      company: 'Tech Corp',
      quote: 'StaffBase transformed our HR operations. We saved 40% of our administrative time!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'CEO',
      company: 'StartUp Inc',
      quote: 'The best employee management system we\'ve used. Intuitive and powerful.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Operations Manager',
      company: 'Global Solutions',
      quote: 'Seamless integration and excellent support. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-2000" />
        </div>
      </div>

      {}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Users className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl">
              <span className="font-bold">Staff</span>
              <span className="text-teal-600">Base</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="rounded-full">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/login')} className="text-base">
              Login
            </Button>
            <Button onClick={() => navigate('/register')} className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-lg shadow-teal-500/30">
              Get Started <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </nav>

      {}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2Nzc0NzEzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-teal-100 to-blue-100 dark:from-teal-900/30 dark:to-blue-900/30 text-teal-700 dark:text-teal-400 text-sm mb-8 shadow-lg">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-medium">Trusted by 1000+ organizations worldwide</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl mb-8 leading-tight">
              <span className="block mb-2">The Future of</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 animate-gradient">
                Employee Management
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Transform your HR operations with StaffBase - the all-in-one platform for modern workforce management.
              From onboarding to performance reviews, we've got you covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 px-10 text-lg h-14 shadow-xl shadow-teal-500/30 group"
                onClick={() => navigate('/register')}
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-10 text-lg h-14 border-2"
                onClick={() => navigate('/contact')}
              >
                Schedule Demo
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="py-16 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center border-2 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-100 to-blue-100 dark:from-teal-900/30 dark:to-blue-900/30 flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-teal-600 to-blue-600 text-transparent bg-clip-text">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-5 dark:opacity-[0.02]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njc3NTkwMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 text-sm mb-6">
              <Zap className="w-4 h-4" />
              <span className="font-medium">Powerful Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Everything you need in one place
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive HR tools designed for modern businesses of all sizes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-transparent hover:scale-105 relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <CardContent className="p-8 relative">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl mb-3">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {}
      <section className="py-24 px-6 bg-gradient-to-r from-teal-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Loved by HR teams worldwide
            </h2>
            <p className="text-xl text-teal-100">
              See what our customers have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-white/20">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="text-base mb-1">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8">
            Ready to transform your HR operations?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of companies already using StaffBase to streamline their workforce management
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 px-12 text-lg h-16 shadow-2xl shadow-teal-500/40 group"
            onClick={() => navigate('/register')}
          >
            Get Started Today
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {}
      <footer className="py-16 px-6 border-t dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl">
                  <span className="font-bold">Staff</span>
                  <span className="text-teal-600">Base</span>
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Modern employee record system for growing businesses.
              </p>
              <div className="flex gap-3">
                <Link to="/community" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors">
                  <Globe className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg">Product</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li><Link to="/features" className="hover:text-teal-600 transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-teal-600 transition-colors">Pricing</Link></li>
                <li><Link to="/security" className="hover:text-teal-600 transition-colors">Security</Link></li>
                <li><Link to="/roadmap" className="hover:text-teal-600 transition-colors">Roadmap</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg">Company</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li><Link to="/about" className="hover:text-teal-600 transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-teal-600 transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="hover:text-teal-600 transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-teal-600 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg">Support</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li><Link to="/help-center" className="hover:text-teal-600 transition-colors">Help Center</Link></li>
                <li><Link to="/documentation" className="hover:text-teal-600 transition-colors">Documentation</Link></li>
                <li><Link to="/api-reference" className="hover:text-teal-600 transition-colors">API Reference</Link></li>
                <li><Link to="/community" className="hover:text-teal-600 transition-colors">Community</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t dark:border-gray-800 text-center text-gray-600 dark:text-gray-400">
            <p>© 2024 StaffBase. All rights reserved. Built with ❤️ for modern HR teams.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};


