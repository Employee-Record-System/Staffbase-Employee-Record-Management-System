
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Mail, Briefcase, User as UserIcon, Lock } from 'lucide-react';
import { getMe, changePassword } from '../../api/auth';
import { applyResignation } from '../../api/resignation';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Textarea } from '../components/ui/textarea.jsx';

export const EmployeeProfile = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [passForm, setPassForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [resignationForm, setResignationForm] = useState({
    lastWorkingDay: "",
    reason: ""
  });
  const [resignationDialogOpen, setResignationDialogOpen] = useState(false);
  const [isSubmittingResignation, setIsSubmittingResignation] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getMe();
      setProfile(res.data);
    } catch (error) {
      console.error("Failed to load profile", error);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    try {
      await changePassword(passForm);
      toast.success("Password changed successfully!");
      setPassForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to change password");
    }
  };

  const handleApplyResignation = async (e) => {
    e.preventDefault();
    if (!resignationForm.lastWorkingDay || !resignationForm.reason) {
      toast.error("Please provide both the last working day and a reason");
      return;
    }
    try {
      setIsSubmittingResignation(true);
      await applyResignation(resignationForm);
      toast.success("Resignation application submitted successfully");
      setResignationDialogOpen(false);
      setResignationForm({ lastWorkingDay: "", reason: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit resignation");
    } finally {
      setIsSubmittingResignation(false);
    }
  };

  if (!profile) return <div className="p-6">Loading Profile...</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Profile</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/edit-profile')}>
            Edit Profile
          </Button>
          <Button variant="destructive" onClick={logout}>
            Sign Out
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-32 h-32 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center overflow-hidden">
              {profile.profilePictureUrl && profile.profilePictureUrl !== "None" ? (
                <img src={profile.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl text-teal-600 dark:text-teal-400">
                  {profile.firstName?.charAt(0)}{profile.lastName?.charAt(0)}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl">{profile.firstName} {profile.lastName}</h2>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 uppercase text-[10px]">
                  {profile.employmentType || 'Active'}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">{profile.designation}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Briefcase className="w-4 h-4" />
                  {profile.departmentName || 'Staffbase Employee'}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="info">Account Info</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Full Name</label>
                <p className="mt-1">{profile.firstName} {profile.lastName}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Date of Birth</label>
                <p className="mt-1">{profile.dateOfBirth || "Not Specified"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Gender</label>
                <p className="mt-1">{profile.gender || "Not Specified"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Nationality</label>
                <p className="mt-1">{profile.nationality || "Not Specified"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Phone</label>
                <p className="mt-1">{profile.phoneNumber || "Not Specified"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Address</label>
                <p className="mt-1">{profile.address || "Not Specified"}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employment Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Employee ID</label>
                <p className="mt-1 font-mono">{profile.employeeId}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Reporting Manager</label>
                <p className="mt-1">{profile.managerName}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Joined On</label>
                <p className="mt-1">{profile.hireDate || "N/A"}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Employment Type</label>
                <div className="mt-1">
                  <Badge variant="secondary">{profile.employmentType}</Badge>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Department</label>
                <p className="mt-1">{profile.departmentName}</p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Work Email</label>
                <p className="mt-1">{profile.email}</p>
              </div>
            </CardContent>
            <CardContent className="pt-0 pb-6">
              <div className="border-t pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-red-600 uppercase tracking-wider">Career Transition</h4>
                    <p className="text-xs text-gray-500 mt-1">Submit a formal resignation notice to the HR department.</p>
                  </div>
                  <Dialog open={resignationDialogOpen} onOpenChange={setResignationDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                        Resign from Position
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Apply for Resignation</DialogTitle>
                        <DialogDescription>
                          This action will initiate the formal exit process. Please provide your intended last working day and a brief reason.
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleApplyResignation} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="lastWorkingDay">Intended Last Working Day</Label>
                          <Input
                            id="lastWorkingDay"
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={resignationForm.lastWorkingDay}
                            onChange={(e) => setResignationForm({ ...resignationForm, lastWorkingDay: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reason">Reason for Resignation</Label>
                          <Textarea
                            id="reason"
                            placeholder="Please provide a reason for your resignation..."
                            required
                            className="min-h-[100px]"
                            value={resignationForm.reason}
                            onChange={(e) => setResignationForm({ ...resignationForm, reason: e.target.value })}
                          />
                        </div>
                        <div className="flex gap-3 pt-2">
                          <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setResignationDialogOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="flex-1 bg-red-600 hover:bg-red-700"
                            disabled={isSubmittingResignation}
                          >
                            {isSubmittingResignation ? "Submitting..." : "Submit Resignation"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
                    value={passForm.currentPassword}
                    onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
                    value={passForm.newPassword}
                    onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
                    value={passForm.confirmPassword}
                    onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Update Password
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
