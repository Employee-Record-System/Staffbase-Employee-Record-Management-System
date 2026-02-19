import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Users, FileText, TrendingUp, Clock, Calendar, Briefcase, Activity, Landmark } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDashboardStats } from '../../api/dashboard';
import { getUserPayments } from '../../api/payment';
import { Badge } from '../components/ui/badge.jsx';
import { Button } from '../components/ui/button.jsx';

const COLORS = ['#0d9488', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDashboardStats();
        setStats(res.data.data);
      } catch (err) {
        console.error("Dashboard data fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="p-6 flex items-center justify-center h-[80vh]">
      <div className="animate-pulse text-primary font-bold text-xl text-center">
        <Activity className="w-12 h-12 mx-auto mb-4 animate-bounce opacity-20" />
        <p>Synchronizing Real-time Metrics...</p>
      </div>
    </div>
  );

  const summaryCards = [
    { title: 'Total Employees', value: stats?.totalEmployees || 0, icon: Users, color: 'text-teal-600', bg: 'bg-teal-50', link: '/directory' },
    { title: 'Departments', value: stats?.totalDepartments || 0, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50', link: '/hr-management' },
    { title: 'Pending Leaves', value: stats?.pendingLeaves || 0, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50', link: '/leaves' },
    { title: 'Today\'s Attendance', value: stats?.attendanceToday || 0, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', link: '/attendance' },
  ];

  const deptChartData = stats?.departmentDistribution
    ? Object.entries(stats.departmentDistribution).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Executive Intelligence</h1>
          <p className="text-muted-foreground italic">Welcome, {user?.username}. Live system overview for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
        <div className="flex gap-2 items-center">
          {user?.role?.toLowerCase() === 'manager' && (
            <Button
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-2 shadow-lg h-9 px-4 transition-all hover:scale-105 active:scale-95"
              onClick={() => navigate('/pricing')}
            >
              <Landmark className="w-4 h-4" />
              BUY
            </Button>
          )}
          <Badge variant="outline" className="bg-white/50 backdrop-blur-sm px-3 py-1 flex gap-2 items-center h-9">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Feed Active
          </Badge>
        </div>
      </header>

      { }
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <Card key={card.title} className="hover:shadow-md transition-all cursor-pointer group" onClick={() => navigate(card.link)}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                  <h3 className="text-3xl font-bold mt-1 group-hover:text-primary transition-colors">{card.value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${card.bg}`}>
                  <card.icon className={`w-6 h-6 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      { }
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base font-bold">Attendance Velocity</CardTitle>
              <CardDescription>Daily check-ins (Last 7 Days)</CardDescription>
            </div>
            <Clock className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.attendanceTrends || []}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base font-bold">Hiring Momentum</CardTitle>
              <CardDescription>Monthly headcount growth</CardDescription>
            </div>
            <Users className="w-4 h-4 text-teal-500" />
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.hiringTrends || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={3} dot={{ r: 4, fill: '#0d9488', strokeWidth: 2, stroke: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      { }
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base font-bold">Financial Outflow</CardTitle>
              <CardDescription>Monthly payroll disbursements (USD)</CardDescription>
            </div>
            <Landmark className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.payrollTrends || []}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} unit="₹" />
                <Tooltip formatter={(value) => [`₹${value.toFixed(2)}`, 'Disbursement']} />
                <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-bold">Dept Distribution</CardTitle>
            <CardDescription>Headcount by department</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deptChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {user?.role?.toLowerCase() === 'admin' && (
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                System Audit Trail
              </CardTitle>
              <CardDescription>Latest security and administrative logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats?.recentActivities?.map((log, i) => (
                  <div key={i} className="flex gap-4 relative">
                    <div className="z-10 w-2 h-2 rounded-full bg-slate-400 mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">{log.action}</p>
                      <p className="text-xs text-slate-500">By {log.performedBy} • {new Date(log.timestamp).toLocaleString()}</p>
                      <p className="text-[11px] text-slate-400 mt-1 italic">{log.details}</p>
                    </div>
                  </div>
                ))}
                {(!stats?.recentActivities || stats.recentActivities.length === 0) && (
                  <p className="text-center py-10 text-gray-400 text-sm italic">No recent activities logged.</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div className={`space-y-6 ${user?.role?.toLowerCase() !== 'admin' ? 'lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6' : ''}`}>
          <Card className={`${user?.role?.toLowerCase() !== 'admin' ? 'h-full mt-6 first:mt-0' : ''} bg-slate-900 text-white border-none overflow-hidden relative`}>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp className="w-32 h-32" />
            </div>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription className="text-slate-400">Current plan: {user?.plan || 'Enterprise'}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 pb-8">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Documents</p>
                <h4 className="text-2xl font-bold mt-1">{stats?.totalDocuments || 0}</h4>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">System Status</p>
                <h4 className="text-2xl font-bold mt-1 text-emerald-400">Stable</h4>
              </div>
            </CardContent>
          </Card>

          <Card className={user?.role?.toLowerCase() !== 'admin' ? 'h-full' : ''}>
            <CardHeader>
              <CardTitle>System Shortcuts</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {user?.role?.toLowerCase() === 'admin' && (
                <>
                  <Button variant="default" className="justify-start gap-2 h-12 bg-teal-600 hover:bg-teal-700 col-span-2" onClick={() => navigate('/admin')}>
                    <Settings className="w-4 h-4" /> Admin Settings
                  </Button>
                  <Button variant="outline" className="justify-start gap-2 h-12" onClick={() => navigate('/audit-logs')}>
                    <Activity className="w-4 h-4 text-purple-500" /> Audit Logs
                  </Button>
                </>
              )}
              <Button variant="outline" className="justify-start gap-2 h-12" onClick={() => navigate('/payroll-management')}>
                <FileText className="w-4 h-4 text-emerald-500" /> Payroll
              </Button>
              <Button variant="outline" className="justify-start gap-2 h-12" onClick={() => navigate('/directory')}>
                <Users className="w-4 h-4 text-blue-500" /> Directory
              </Button>
              <Button variant="outline" className="justify-start gap-2 h-12" onClick={() => navigate('/leaves')}>
                <Calendar className="w-4 h-4 text-purple-500" /> Leaves
              </Button>
              <Button variant="outline" className="justify-start gap-2 h-12" onClick={() => navigate('/attendance')}>
                <Clock className="w-4 h-4 text-orange-500" /> Attendance
              </Button>
              {user?.role?.toLowerCase() === 'manager' && (
                <Button variant="outline" className="justify-start gap-2 h-12 col-span-2 bg-indigo-50 hover:bg-indigo-100" onClick={() => navigate('/pricing')}>
                  <Activity className="w-4 h-4 text-indigo-600" /> Upgrade Plan
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};


