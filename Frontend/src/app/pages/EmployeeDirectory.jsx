import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent } from '../components/ui/card.jsx';
import { Input } from '../components/ui/input.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Search, Filter, Mail, Phone, MapPin, User, Edit, Trash } from 'lucide-react';
import { toast } from 'sonner';
import { getAllEmployees, deleteEmployee } from '../../api/employees';

export const EmployeeDirectory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await getAllEmployees();
      if (res.data && res.data.success) {
        setEmployees(res.data.data);
      } else if (Array.isArray(res.data)) {
        setEmployees(res.data);
      } else if (res.data && res.data.data && Array.isArray(res.data.data)) {
        // Handle paginated or wrapped response if strictly following APIResponse structure
        setEmployees(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch employees", error);
      toast.error("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.firstName} ${emp.lastName}`;
    const matchesSearch =
      fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (emp.email && emp.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (emp.departmentName && emp.departmentName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDept = selectedDept === 'all' || emp.departmentName === selectedDept;
    return matchesSearch && matchesDept;
  });

  // Extract unique departments from the fetched data
  const departments = Array.from(new Set(employees.map((e) => e.departmentName).filter(Boolean)));

  const handleViewProfile = (employeeId) => {
    navigate(`/directory/employee/${employeeId}`);
  };

  const handleSendEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        toast.success("Employee deleted successfully");
        fetchEmployees(); // Refresh list
      } catch (error) {
        toast.error("Failed to delete employee");
      }
    }
  };

  if (loading) {
    return <div className="p-6">Loading Directory...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl">Employee Directory</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Browse and search through all employees
        </p>
      </div>

      <Tabs defaultValue="directory" className="w-full">
        <TabsList>
          <TabsTrigger value="directory">Directory</TabsTrigger>
          <TabsTrigger value="orgchart">Org Chart</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4">
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search employees..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEmployees.map((emp) => (
              <Card key={emp.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {emp.profilePictureUrl && emp.profilePictureUrl !== "None" ? (
                        <img src={emp.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl text-teal-600 dark:text-teal-400">
                          {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate font-medium">{emp.firstName} {emp.lastName}</h3>
                      <p className="text-sm text-gray-500 truncate">{emp.jobTitle}</p>
                      {/* Using email prefix or UUID slice as ID display since we lack specific EmployeeID field */}
                      <Badge variant="outline" className="mt-2 text-xs">
                        {emp.departmentName || 'No Dept'}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{emp.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      {emp.phoneNumber || 'N/A'}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      {emp.address || 'N/A'}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewProfile(emp.id)}>
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleSendEmail(emp.email)}>
                      <Mail className="w-4 h-4" />
                    </Button>
                    {['hr', 'admin'].includes(user?.role?.toLowerCase()) && (
                      <>
                        <Button variant="outline" size="sm" onClick={() => navigate(`/directory/edit/${emp.id}`)}>
                          <Edit className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(emp.id)}>
                          <Trash className="w-4 h-4 text-red-600" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredEmployees.length === 0 && (
              <div className="col-span-full text-center py-10 text-gray-500">
                No employees found.
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="orgchart">
          <Card>
            <CardContent className="p-8">
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold mb-2">Organization Chart</h2>
                  <p className="text-sm text-gray-500">All Employees</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {employees.map((emp) => (
                    <div key={emp.id} className="text-center flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2 overflow-hidden">
                        {emp.profilePictureUrl && emp.profilePictureUrl !== "None" ? (
                          <img src={emp.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium truncate w-full" title={`${emp.firstName} ${emp.lastName}`}>
                        {emp.firstName} {emp.lastName}
                      </p>
                      <p className="text-xs text-gray-500 truncate w-full" title={emp.jobTitle}>
                        {emp.jobTitle}
                      </p>
                      <p className="text-[10px] text-teal-600 truncate w-full" title={emp.departmentName}>
                        {emp.departmentName}
                      </p>
                    </div>
                  ))}
                </div>
                {employees.length === 0 && (
                  <div className="text-center py-10 text-gray-500">
                    No employees found to display in chart.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
