import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Download, Calendar, Loader2 } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { downloadEmployeeReport } from '../../api/admin';
import { getAllEmployees } from '../../api/employees';
import { toast } from 'sonner';

const COLORS = ['#0d9488', '#14b8a6', '#2dd4bf', '#5eead4', '#99f6e4', '#ccfbf1'];

export const Reports = () => {
  const [dateRange, setDateRange] = useState('6months');
  const [exporting, setExporting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [analyticsData, setAnalyticsData] = useState({
    headcountByDepartment: [],
    hiringTrend: [],
    genderDiversity: [],
    departmentStats: []
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getAllEmployees();
      const empData = res.data.data || (Array.isArray(res.data) ? res.data : []);
      setEmployees(empData);
      processAnalytics(empData);
    } catch (error) {
      console.error("Failed to fetch data", error);
      toast.error("Failed to load report data");
    } finally {
      setLoading(false);
    }
  };

  const processAnalytics = (data) => {
    // 1. Headcount by Department
    const deptCount = {};
    data.forEach(emp => {
      const dept = emp.departmentName || 'Unknown';
      deptCount[dept] = (deptCount[dept] || 0) + 1;
    });
    const headcountByDepartment = Object.keys(deptCount).map(dept => ({
      name: dept,
      value: deptCount[dept]
    }));

    // 2. Hiring Trend (Last 6 months) - grouping by join date
    const months = {};
    const today = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = d.toLocaleString('default', { month: 'short' });
      months[monthName] = 0;
    }

    data.forEach(emp => {
      if (emp.hireDate) {
        const hireDate = new Date(emp.hireDate);
        // data check: is it within last 6 months?
        // keeping it simple: just matching month names for now or simplified logic
        const monthName = hireDate.toLocaleString('default', { month: 'short' });
        if (months.hasOwnProperty(monthName)) {
          months[monthName]++;
        }
      }
    });

    const hiringTrend = Object.keys(months).map(month => ({
      month,
      hires: months[month]
    }));


    // 3. Gender Diversity
    const genderCount = {};
    data.forEach(emp => {
      const gender = emp.gender || 'Not Specified';
      genderCount[gender] = (genderCount[gender] || 0) + 1;
    });
    const genderDiversity = Object.keys(genderCount).map(gender => ({
      name: gender,
      value: genderCount[gender]
    }));

    // 4. Department Stats
    const totalEmployees = data.length;
    const departmentStats = Object.keys(deptCount).map((dept, index) => ({
      id: index,
      name: dept,
      headCount: deptCount[dept],
      percentage: ((deptCount[dept] / totalEmployees) * 100).toFixed(1)
    }));

    setAnalyticsData({
      headcountByDepartment,
      hiringTrend,
      genderDiversity,
      departmentStats
    });
  };

  const handleExportCSV = async () => {
    setExporting(true);
    try {
      const response = await downloadEmployeeReport();
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `employees_report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success('CSV exported successfully!');
    } catch (error) {
      console.error(error);
      if (error.response?.data instanceof Blob && error.response.data.type === 'application/json') {
        const text = await error.response.data.text();
        try {
          const json = JSON.parse(text);
          toast.error(json.message || 'Failed to export CSV');
        } catch (e) {
          toast.error('Failed to export CSV');
        }
      } else {
        toast.error(error.response?.data?.message || 'Failed to export CSV');
      }
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Reports & Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Workforce insights and data analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2" onClick={handleExportCSV} disabled={exporting}>
            <Download className="w-4 h-4" />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Headcount by Department</CardTitle>
            <CardDescription>Current employee distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.headcountByDepartment}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-800" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="#0d9488" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hiring Trend</CardTitle>
            <CardDescription>New joiners over recent months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.hiringTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-800" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="hires"
                  stroke="#0d9488"
                  strokeWidth={3}
                  dot={{ r: 6, fill: '#0d9488' }}
                  name="New Hires"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gender Diversity</CardTitle>
            <CardDescription>Workforce gender distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.genderDiversity}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analyticsData.genderDiversity.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Statistics</CardTitle>
            <CardDescription>Overview of all departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {analyticsData.departmentStats.map((dept) => (
                <div key={dept.id} className="flex items-center justify-between p-3 border rounded-lg dark:border-gray-800">
                  <div>
                    <p className="text-sm font-medium">{dept.name}</p>
                    <p className="text-xs text-gray-500">Active</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{dept.headCount} employees</p>
                    <p className="text-xs text-gray-500">
                      {dept.percentage}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Data Export</CardTitle>
          <CardDescription>Download employee data in various formats</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[400px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((emp) => (
                  <TableRow key={emp.id}>
                    <TableCell className="font-mono text-xs">{emp.id.substring(0, 8)}...</TableCell>
                    <TableCell>{emp.firstName} {emp.lastName}</TableCell>
                    <TableCell>{emp.departmentName || 'N/A'}</TableCell>
                    <TableCell>{emp.jobTitle}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        {emp.employmentType || 'ACTIVE'}
                      </span>
                    </TableCell>
                    <TableCell>{emp.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};


