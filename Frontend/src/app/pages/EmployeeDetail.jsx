import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Briefcase, MessageCircle, User } from 'lucide-react';
import { getEmployeeById } from '../../api/employees';
import { toast } from 'sonner';

export const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await getEmployeeById(id);
        if (res.data && res.data.success) {
          setEmployee(res.data.data);
        } else {
          setEmployee(res.data);
        }
      } catch (err) {
        toast.error("Failed to load employee details");
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchEmployee();
    }
  }, [id]);

  if (loading) return <div className="p-12 text-center">Loading details...</div>;

  if (!employee) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Employee not found</p>
            <Button onClick={() => navigate('/directory')} className="mt-4">
              Back to Directory
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSendMessage = () => {
    toast.success(`Message sent to ${employee.firstName}`);
  };

  const handleSendEmail = () => {
    window.location.href = `mailto:${employee.email}`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/directory')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl">Employee Profile</h1>
          <p className="text-sm text-gray-500">View employee information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSendEmail} className="gap-2">
            <Mail className="w-4 h-4" />
            Send Email
          </Button>
          <Button onClick={handleSendMessage} className="gap-2">
            <MessageCircle className="w-4 h-4" />
            Message
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center overflow-hidden flex-shrink-0">
              {employee.profilePictureUrl && employee.profilePictureUrl !== "None" ? (
                <img src={employee.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl text-teal-600 dark:text-teal-400">
                  {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl">{employee.firstName} {employee.lastName}</h2>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 uppercase">
                  {employee.employmentType || "ACTIVE"}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{employee.jobTitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  {employee.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  {employee.phoneNumber || "No Phone"}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Briefcase className="w-4 h-4" />
                  {employee.departmentName || "No Dept"}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <User className="w-4 h-4" />
                  Reports to: {employee.managerName || "None"}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Joined {employee.hireDate || "Not Set"}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  {employee.address || "Not Set"}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="emergency">Emergency Contact</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Employee ID</label>
                <p className="mt-1 font-mono">{employee.id}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Date of Birth</label>
                <p className="mt-1">{employee.dateOfBirth || "N/A"}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Gender</label>
                <p className="mt-1">{employee.gender || "N/A"}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Nationality</label>
                <p className="mt-1">{employee.nationality || "N/A"}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Personal Email</label>
                <p className="mt-1">{employee.personalEmail || "N/A"}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emergency">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {employee.emergencyContactName ? (
                <>
                  <div>
                    <label className="text-sm text-gray-500">Contact Name</label>
                    <p className="mt-1">{employee.emergencyContactName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Phone Number</label>
                    <p className="mt-1">{employee.emergencyContactPhone}</p>
                  </div>
                </>
              ) : (
                <p className="text-gray-500 col-span-2">No emergency contact information available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employment">
          <Card>
            <CardHeader>
              <CardTitle>Employment Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Department</label>
                <p className="mt-1">{employee.departmentName}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Job Title</label>
                <p className="mt-1">{employee.jobTitle}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Manager</label>
                <p className="mt-1">{employee.managerName}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Employment Type</label>
                <p className="mt-1">{employee.employmentType}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Base Salary</label>
                <p className="mt-1">
                  {employee.baseSalary ? `₹${employee.baseSalary.toLocaleString()}` : 'N/A'}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
