import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Progress } from '../components/ui/progress.jsx';
import { UserCircle, Plus, CheckCircle, Clock, X, Check, FileText, Landmark } from 'lucide-react';
import { toast } from 'sonner';
import * as leavesApi from '../../api/leaves';
import * as employeesApi from '../../api/employees';
import * as orgApi from '../../api/organization';
import * as resignationApi from '../../api/resignation';
import { mockDepartments } from '../data/mockData';

export const HRManagement = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    department: '',
    jobTitle: '',
    managerId: '',
    hireDate: new Date().toISOString().split('T')[0],
    baseSalary: '',
    employmentType: 'PROBATION',
    gender: 'MALE'
  });
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [resignations, setResignations] = useState([]);

  React.useEffect(() => {
    init();
  }, []);

  const init = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchLeaves(), fetchEmployees(), fetchDepartments(), fetchResignations()]);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await employeesApi.getAllEmployees();
      setEmployees(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch employees", err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await orgApi.getDepartments();
      const dbDepts = res.data.data || [];
      const mergedDepts = [...dbDepts];

      mockDepartments.forEach(mockDept => {
        if (!mergedDepts.find(d => d.name.toLowerCase() === mockDept.name.toLowerCase())) {
          mergedDepts.push(mockDept);
        }
      });
      setDepartments(mergedDepts);
    } catch (err) {
      console.error("Failed to fetch departments", err);
      setDepartments(mockDepartments);
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await leavesApi.getAllLeaves();
      setLeaveRequests(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLeaveAction = async (id, status) => {
    try {
      await leavesApi.takeLeaveAction(id, {
        status,
        remarks: `Actioned by HR at ${new Date().toLocaleString()}`
      });
      toast.success(`Leave ${status.toLowerCase()} successfully`);
      fetchLeaves();
    } catch (err) {
      toast.error("Failed to process leave request");
    }
  };

  const probationEmployees = employees.filter((e) =>
    e.employmentType && String(e.employmentType).toUpperCase() === 'PROBATION'
  );
  const totalSteps = 3;

  const [exitChecklist, setExitChecklist] = useState([
    { id: 1, title: 'Exit Interview Completed', done: true },
    { id: 2, title: 'Assets Returned', done: true },
    { id: 3, title: 'Access Revoked', done: false },
    { id: 4, title: 'Final Settlement', done: false },
    { id: 5, title: 'Experience Letter Issued', done: false },
  ]);

  const handleMarkComplete = (id) => {
    setExitChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, done: true } : item
    ));
    const item = exitChecklist.find(i => i.id === id);
    toast.success(`${item.title} marked as completed`);
  };

  const handleInputChange = (field, value) => {
    setNewEmployee(prev => ({ ...prev, [field]: value }));
  };

  const handleOnboard = async () => {
    try {
      const payload = {
        ...newEmployee,
        managerId: newEmployee.managerId || null,
        baseSalary: newEmployee.baseSalary ? parseFloat(newEmployee.baseSalary) : null,
        dateOfBirth: newEmployee.dateOfBirth || null,
        hireDate: newEmployee.hireDate || null,
      };
      await employeesApi.createEmployee(payload);
      toast.success("Employee onboarded successfully!");
      setIsDialogOpen(false);
      setCurrentStep(1);
      setNewEmployee({
        firstName: '', lastName: '', email: '', phoneNumber: '', dateOfBirth: '',
        department: '', jobTitle: '', managerId: '', hireDate: new Date().toISOString().split('T')[0],
        baseSalary: '', employmentType: 'PROBATION', gender: 'MALE'
      });
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to onboard employee");
    }
  };

  const handleConfirmProbation = (id) => {
    setEmployees(employees.map(emp =>
      emp.id === id ? { ...emp, status: 'Active' } : emp
    ));
    toast.success("Employee probation confirmed!");
  };

  const handleReviewProbation = (name) => {
    toast.info(`Review process started for ${name}`);
  };

  const fetchResignations = async () => {
    try {
      const res = await resignationApi.getAllResignations();
      setResignations(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch resignations", err);
    }
  };

  const handleAcceptResignation = async (id) => {
    try {
      await resignationApi.updateResignationStatus(id, 'APPROVED', 'Accepted by HR');
      toast.success("Resignation accepted. Exit process initiated.");
      fetchResignations();
    } catch (err) {
      toast.error("Failed to accept resignation");
    }
  };

  const handleRejectResignation = async (id) => {
    try {
      await resignationApi.updateResignationStatus(id, 'REJECTED', 'Rejected by HR');
      toast.success("Resignation rejected.");
      fetchResignations();
    } catch (err) {
      toast.error("Failed to reject resignation");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">HR Management Console</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage onboarding, probation, and exit processes
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Onboard Employee
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Employee Onboarding Wizard</DialogTitle>
              <DialogDescription>
                Step {currentStep} of {totalSteps}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <Progress value={(currentStep / totalSteps) * 100} />

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>First Name</Label>
                      <Input
                        placeholder="e.g. John"
                        value={newEmployee.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name</Label>
                      <Input
                        placeholder="e.g. Doe"
                        value={newEmployee.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Work Email</Label>
                      <Input
                        type="email"
                        placeholder="john.doe@company.com"
                        value={newEmployee.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input
                        placeholder="+1 234 567 890"
                        value={newEmployee.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Date of Birth</Label>
                      <Input
                        type="date"
                        value={newEmployee.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Gender</Label>
                      <Select value={newEmployee.gender} onValueChange={(v) => handleInputChange('gender', v)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Job Assignment</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Select onValueChange={(v) => handleInputChange('department', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select dept" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map(dept => (
                            <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Job Title</Label>
                      <Input
                        placeholder="e.g. Senior Developer"
                        value={newEmployee.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Reporting Manager</Label>
                      <Select onValueChange={(v) => handleInputChange('managerId', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select manager" />
                        </SelectTrigger>
                        <SelectContent>
                          {employees.map(emp => (
                            <SelectItem key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Hire Date</Label>
                      <Input
                        type="date"
                        value={newEmployee.hireDate}
                        onChange={(e) => handleInputChange('hireDate', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Financials & Contract</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 col-span-2">
                      <Label>Base Annual Salary (USD)</Label>
                      <div className="relative">
                        <Landmark className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <Input
                          type="number"
                          className="pl-9"
                          placeholder="0.00"
                          value={newEmployee.baseSalary}
                          onChange={(e) => handleInputChange('baseSalary', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Employment Type</Label>
                      <Select value={newEmployee.employmentType} onValueChange={(v) => handleInputChange('employmentType', v)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="FULL_TIME">Full Time</SelectItem>
                          <SelectItem value="PART_TIME">Part Time</SelectItem>
                          <SelectItem value="CONTRACT">Contract</SelectItem>
                          <SelectItem value="INTERN">Intern</SelectItem>
                          <SelectItem value="PROBATION">Probation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => {
                    if (currentStep === totalSteps) {
                      handleOnboard();
                    } else {
                      setCurrentStep(Math.min(totalSteps, currentStep + 1));
                    }
                  }}
                >
                  {currentStep === totalSteps ? 'Complete' : 'Next'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="probation" className="w-full">
        <TabsList>
          <TabsTrigger value="directory">Employee Directory</TabsTrigger>
          <TabsTrigger value="probation">Probation Tracking</TabsTrigger>
          <TabsTrigger value="leaves">Leave Approvals</TabsTrigger>
          <TabsTrigger value="resignation">Resignation Processing</TabsTrigger>
          <TabsTrigger value="exit">Exit Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="directory">
          <Card>
            <CardHeader>
              <CardTitle>Employee Directory</CardTitle>
              <CardDescription>View and manage all employee records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-900">
                    <tr className="text-left">
                      <th className="p-4 font-medium text-slate-500">Name</th>
                      <th className="p-4 font-medium text-slate-500">Department</th>
                      <th className="p-4 font-medium text-slate-500">Job Title</th>
                      <th className="p-4 font-medium text-slate-500">Manager</th>
                      <th className="p-4 font-medium text-slate-500">Type</th>
                      <th className="p-4 font-medium text-slate-500">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp) => (
                      <tr key={emp.id} className="border-t hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="p-4 font-medium flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          {emp.firstName} {emp.lastName}
                        </td>
                        <td className="p-4 text-slate-500">{emp.departmentName}</td>
                        <td className="p-4 text-slate-500">{emp.jobTitle}</td>
                        <td className="p-4 text-slate-500">{emp.managerName || '-'}</td>
                        <td className="p-4">
                          <Badge variant="outline" className={
                            emp.employmentType === 'PROBATION' ? 'border-orange-200 bg-orange-50 text-orange-700' :
                              emp.employmentType === 'FULL_TIME' ? 'border-green-200 bg-green-50 text-green-700' : ''
                          }>
                            {emp.employmentType}
                          </Badge>
                        </td>
                        <td className="p-4 text-slate-500">
                          {emp.hireDate ? new Date(emp.hireDate).toLocaleDateString() : '-'}
                        </td>
                      </tr>
                    ))}
                    {employees.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-gray-500">No employees found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaves" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave Requests for Approval</CardTitle>
              <CardDescription>Review and action pending leave applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaveRequests.filter(l => l.status === 'PENDING').map((leave) => (
                  <div key={leave.id} className="flex items-center justify-between p-4 border rounded-xl dark:border-gray-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-bold">{leave.employeeName}</p>
                        <p className="text-sm text-gray-500">{leave.leaveType} • {leave.startDate} to {leave.endDate}</p>
                        <p className="text-xs text-gray-400 mt-1 italic">"{leave.reason}"</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => handleLeaveAction(leave.id, 'REJECTED')}
                      >
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleLeaveAction(leave.id, 'APPROVED')}
                      >
                        <Check className="w-4 h-4 mr-1" /> Approve
                      </Button>
                    </div>
                  </div>
                ))}
                {leaveRequests.filter(l => l.status === 'PENDING').length === 0 && (
                  <div className="text-center py-10 text-gray-400">
                    <CheckCircle className="w-10 h-10 mx-auto mb-3 opacity-20" />
                    <p>No pending leave requests.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="probation" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {probationEmployees.length === 0 ? (
              <div className="col-span-full p-4 text-center text-gray-500 border rounded-lg bg-slate-50 dark:bg-slate-900/50">
                No employees currently on probation.
              </div>
            ) : (
              probationEmployees.map((emp) => (
                <Card key={emp.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <CardTitle className="text-sm">{emp.firstName} {emp.lastName}</CardTitle>
                        <p className="text-xs text-gray-500">{emp.jobTitle}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Probation Progress</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div className="text-xs text-gray-500">
                      <p>Started: {emp.hireDate ? new Date(emp.hireDate).toLocaleDateString() : 'N/A'}</p>
                      <p>Expected Confirmation: {Math.max(0, 90 - Math.ceil((new Date() - new Date(emp.hireDate)) / (1000 * 60 * 60 * 24)))} days remaining</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleReviewProbation(emp.name)}
                      >
                        Review
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleConfirmProbation(emp.id)}
                      >
                        Confirm
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="resignation">
          <Card>
            <CardHeader>
              <CardTitle>Resignation Processing Workflow</CardTitle>
              <CardDescription>Active resignation cases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resignations.filter(r => r.status === 'PENDING').map((res) => (
                  <div key={res.id} className="border rounded-lg p-4 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                          <span className="text-sm font-bold text-orange-700 dark:text-orange-300">
                            {res.firstName?.[0]}{res.lastName?.[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold">{res.firstName} {res.lastName}</p>
                          <p className="text-sm text-gray-500">{res.jobTitle}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        {res.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>Resignation Date: {new Date(res.resignationDate).toLocaleDateString()}</p>
                      <p>Last Working Day: {new Date(res.lastWorkingDay).toLocaleDateString()}</p>
                      <p>Reason: <span className="italic">"{res.reason}"</span></p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-200 text-red-700 hover:bg-red-50"
                        onClick={() => handleRejectResignation(res.id)}
                      >
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-green-200 text-green-700 hover:bg-green-50"
                        onClick={() => handleAcceptResignation(res.id)}
                      >
                        Accept Resignation
                      </Button>
                    </div>
                  </div>
                ))}
                {resignations.filter(r => r.status === 'PENDING').length === 0 && (
                  <div className="text-center py-10 text-gray-400">
                    <CheckCircle className="w-10 h-10 mx-auto mb-3 opacity-20 text-green-500" />
                    <p>No active resignation cases.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exit">
          <Card>
            <CardHeader>
              <CardTitle>Exit Checklist</CardTitle>
              <CardDescription>Complete all steps for employee exit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {exitChecklist.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 border rounded-lg dark:border-gray-800"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.done
                      ? 'bg-green-100 dark:bg-green-900'
                      : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                      {item.done ? (
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <span className="flex-1">{item.title}</span>
                    {!item.done && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleMarkComplete(item.id)}
                      >
                        Mark Complete
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};


