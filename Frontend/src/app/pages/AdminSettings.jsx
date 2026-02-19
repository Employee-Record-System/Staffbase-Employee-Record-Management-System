import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Switch } from '../components/ui/switch.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Building, MapPin, Briefcase, Plus, Edit, Trash, Upload, Download, FileText, Activity, Settings2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { mockDepartments } from '../data/mockData.js';
import * as adminApi from '../../api/admin';

export const AdminSettings = () => {
  const [systemSettings, setSystemSettings] = useState({
    emailNotifications: true,
    autoApproval: false,
    twoFactorAuth: true,
    maintenanceMode: false,
  });

  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);

  // Dialog States
  const [isDeptDialogOpen, setIsDeptDialogOpen] = useState(false);
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [isLocDialogOpen, setIsLocDialogOpen] = useState(false);

  // Form States
  const [newDept, setNewDept] = useState({ name: '', managerName: '', description: '' });
  const [newRole, setNewRole] = useState({ name: '', level: '', department: '' });
  const [newLoc, setNewLoc] = useState({ name: '', country: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [deptRes, desigRes, locRes, settingsRes] = await Promise.all([
        adminApi.getAllDepartments(),
        adminApi.getAllDesignations(),
        adminApi.getAllLocations(),
        adminApi.getSystemSettings()
      ]);

      setDepartments(deptRes.data.data || []);
      setDesignations(desigRes.data.data || []);
      setLocations(locRes.data.data || []);

      if (settingsRes.data && settingsRes.data.data) {
        const settingsMap = settingsRes.data.data;
        setSystemSettings({
          emailNotifications: settingsMap.emailNotifications === 'true',
          autoApproval: settingsMap.autoApproval === 'true',
          twoFactorAuth: settingsMap.twoFactorAuth === 'true',
          maintenanceMode: settingsMap.maintenanceMode === 'true',
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load some settings");
      setDepartments(mockDepartments);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async () => {
    if (!newDept.name) {
      toast.error("Department name is required");
      return;
    }
    try {
      await adminApi.addDepartment(newDept);
      toast.success("Department added successfully!");
      setIsDeptDialogOpen(false);
      setNewDept({ name: '', managerName: '', description: '' });
      fetchData();
    } catch (err) {
      toast.error("Failed to add department");
    }
  };

  const handleDeleteDepartment = async (id) => {
    try {
      await adminApi.deleteDepartment(id);
      toast.success("Department deleted");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete department");
    }
  };

  const handleAddRole = async () => {
    if (!newRole.name) {
      toast.error("Role name is required");
      return;
    }
    try {
      await adminApi.addDesignation(newRole);
      toast.success("Role added successfully!");
      setIsRoleDialogOpen(false);
      setNewRole({ name: '', level: '', department: '' });
      fetchData();
    } catch (err) {
      toast.error("Failed to add role");
    }
  };

  const handleDeleteRole = async (id) => {
    try {
      await adminApi.deleteDesignation(id);
      toast.success("Role deleted");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete role");
    }
  };

  const handleAddLocation = async () => {
    if (!newLoc.name || !newLoc.country) {
      toast.error("Name and country are required");
      return;
    }
    try {
      await adminApi.addLocation(newLoc);
      toast.success("Location added successfully!");
      setIsLocDialogOpen(false);
      setNewLoc({ name: '', country: '' });
      fetchData();
    } catch (err) {
      toast.error("Failed to add location");
    }
  };

  const handleDeleteLocation = async (id) => {
    try {
      await adminApi.deleteLocation(id);
      toast.success("Location deleted");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete location");
    }
  };

  const handleUpdateSettings = async () => {
    try {
      const payload = {
        emailNotifications: String(systemSettings.emailNotifications),
        autoApproval: String(systemSettings.autoApproval),
        twoFactorAuth: String(systemSettings.twoFactorAuth),
        maintenanceMode: String(systemSettings.maintenanceMode),
      };
      await adminApi.updateSystemSettings(payload);
      toast.success("Settings applied successfully");
    } catch (err) {
      toast.error("Failed to update settings");
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImporting(true);
    try {
      const res = await adminApi.importEmployees(file);
      const { successCount, failCount, errors } = res.data;
      toast.success(`Successfully imported ${successCount} employees!`);
      if (failCount > 0) {
        toast.error(`Failed to import ${failCount} rows. Check console for details.`);
        console.error("Import Errors:", errors);
      }
    } catch (err) {
      toast.error("Failed to import file. Ensure CSV format is correct.");
    } finally {
      setImporting(false);
      e.target.value = '';
    }
  };

  const handleExport = async () => {
    try {
      const res = await adminApi.downloadEmployeeReport();
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/csv' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'employees_report.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Report downloaded successfully");
    } catch (err) {
      console.error(err);
      if (err.response?.data instanceof Blob && err.response.data.type === 'application/json') {
        const text = await err.response.data.text();
        try {
          const json = JSON.parse(text);
          toast.error(json.message || 'Failed to generate report');
        } catch (e) {
          toast.error('Failed to generate report');
        }
      } else {
        toast.error(err.response?.data?.message || "Failed to generate report");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
        <p className="text-sm text-gray-500 font-medium">Synchronizing enterprise records...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Control Center</h1>
          <p className="text-muted-foreground italic">
            Global configuration and organizational orchestration
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={handleExport}>
            <Download className="w-4 h-4" /> Export All Data
          </Button>
        </div>
      </header>

      <Tabs defaultValue="departments" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="departments">Org Structure</TabsTrigger>
          <TabsTrigger value="designations">Designations</TabsTrigger>
          <TabsTrigger value="locations">Global Sites</TabsTrigger>
          <TabsTrigger value="operations">Bulk Operations</TabsTrigger>
          <TabsTrigger value="system">System Prefs</TabsTrigger>
        </TabsList>

        <TabsContent value="departments" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={isDeptDialogOpen} onOpenChange={setIsDeptDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-lg">
                  <Plus className="w-4 h-4" />
                  Add Department
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Department</DialogTitle>
                  <DialogDescription>
                    Create a new organizational unit
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Department Name</Label>
                    <Input
                      placeholder="e.g., Artificial Intelligence"
                      value={newDept.name}
                      onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Lead / Manager</Label>
                    <Input
                      placeholder="Manager name"
                      value={newDept.managerName}
                      onChange={(e) => setNewDept({ ...newDept, managerName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      placeholder="Brief description"
                      value={newDept.description}
                      onChange={(e) => setNewDept({ ...newDept, description: e.target.value })}
                    />
                  </div>
                  <Button className="w-full mt-4" onClick={handleAddDepartment}>Confirm Creation</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <Card key={dept.id} className="hover:shadow-md transition-all group overflow-hidden">
                <CardHeader className="pb-3 bg-slate-50/50">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center border-2 border-white dark:border-slate-800">
                      <Building className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div className="flex gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-red-50 hover:text-red-600" onClick={() => handleDeleteDepartment(dept.id)}>
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 space-y-2">
                  <h3 className="font-bold text-lg">{dept.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    Managed by <span className="text-slate-900 dark:text-slate-100 font-medium">{dept.managerName || 'TBA'}</span>
                  </p>
                  <div className="pt-3 border-t flex justify-between items-center mt-2">
                    <span className="text-xs font-bold text-teal-600 uppercase tracking-tighter">{dept.employeeCount} Members</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="designations">
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between bg-slate-50/50">
              <div>
                <CardTitle>Role Management</CardTitle>
                <CardDescription>Defining the hierarchy of the organization</CardDescription>
              </div>
              <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" /> Add Role
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Role</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label>Role Name</Label>
                      <Input
                        placeholder="e.g., Software Architect"
                        value={newRole.name}
                        onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Level</Label>
                      <Input
                        placeholder="e.g., Senior / Lead"
                        value={newRole.level}
                        onChange={(e) => setNewRole({ ...newRole, level: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Input
                        placeholder="e.g., Engineering"
                        value={newRole.department}
                        onChange={(e) => setNewRole({ ...newRole, department: e.target.value })}
                      />
                    </div>
                    <Button className="w-full" onClick={handleAddRole}>Create Role</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y dark:divide-slate-800">
                {designations.length === 0 ? (
                  <div className="p-10 text-center text-gray-400">No roles defined yet</div>
                ) : (
                  designations.map((designation) => (
                    <div
                      key={designation.id}
                      className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                          <Briefcase className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{designation.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-[10px]">{designation.department}</Badge>
                            <span className="text-[10px] text-slate-400 uppercase font-black">{designation.level} STRATUM</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="text-red-500 rounded-full" onClick={() => handleDeleteRole(designation.id)}><Trash className="w-4 h-4" /></Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((location) => (
              <Card key={location.id} className="relative group overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 text-red-500" onClick={() => handleDeleteLocation(location.id)}>
                      <Trash className="w-3 h-3" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-1">
                  <h3 className="font-bold">{location.name}</h3>
                  <p className="text-sm text-muted-foreground">{location.country}</p>
                  <p className="text-[10px] text-blue-600 font-bold mt-2 uppercase">
                    {location.employeeCount} ACTIVE USERS
                  </p>
                </CardContent>
              </Card>
            ))}
            <Dialog open={isLocDialogOpen} onOpenChange={setIsLocDialogOpen}>
              <DialogTrigger asChild>
                <Card className="border-dashed flex flex-col items-center justify-center p-6 text-muted-foreground hover:bg-slate-50 transition-all cursor-pointer min-h-[160px]">
                  <Plus className="w-8 h-8 mb-2 opacity-50" />
                  <span className="text-sm">Register New Office</span>
                </Card>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Global Site</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Office Name</Label>
                    <Input
                      placeholder="e.g., Tokyo HQ"
                      value={newLoc.name}
                      onChange={(e) => setNewLoc({ ...newLoc, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Country</Label>
                    <Input
                      placeholder="e.g., Japan"
                      value={newLoc.country}
                      onChange={(e) => setNewLoc({ ...newLoc, country: e.target.value })}
                    />
                  </div>
                  <Button className="w-full" onClick={handleAddLocation}>Register Site</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </TabsContent>

        <TabsContent value="operations">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5 text-primary" />
                  Employee Pulse Ingestion
                </CardTitle>
                <CardDescription>Rapidly onboard multiple employees via CSV file</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center space-y-4 bg-slate-50/50">
                  <FileText className="w-12 h-12 text-slate-300" />
                  <div>
                    <p className="font-bold text-sm">Upload CSV Template</p>
                    <p className="text-xs text-slate-500 mt-1">Headers: FirstName, LastName, Email, JobTitle, HireDate, Department</p>
                  </div>
                  <Button className="gap-2 relative" disabled={importing}>
                    <Upload className="w-4 h-4" />
                    {importing ? "Processing..." : "Select File"}
                    <input
                      type="file"
                      accept=".csv"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleImport}
                      disabled={importing}
                    />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-emerald-500" />
                  Data Fortress Export
                </CardTitle>
                <CardDescription>Extract complete directory for audit or backup</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-8 border rounded-2xl bg-emerald-50/30 flex flex-col items-center justify-center text-center space-y-4">
                  <Activity className="w-12 h-12 text-emerald-200" />
                  <p className="text-xs text-slate-600 font-medium max-w-xs">Generate a timestamped CSV report containing all active and inactive employee metadata.</p>
                  <Button variant="success" className="w-full h-12 font-bold shadow-md" onClick={handleExport}>
                    Generate Full Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system">
          <Card className="border-none shadow-sm">
            <CardHeader className="bg-slate-50/50">
              <CardTitle className="flex items-center gap-2"><Settings2 className="w-5 h-5" /> Enterprise Preferences</CardTitle>
              <CardDescription>
                Configure system-wide behavioral protocols
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              {[
                { label: 'Cloud Notifications', desc: 'Real-time SMTP alerts for HR events', key: 'emailNotifications' },
                { label: 'Smart Approvals', desc: 'AI-driven validation for leave requests', key: 'autoApproval' },
                { label: 'Vortex Protocol', desc: 'Enforce biometric 2FA for privileged accounts', key: 'twoFactorAuth' },
                { label: 'Blackout Mode', desc: 'System-wide maintenance lockout', key: 'maintenanceMode' }
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between p-4 rounded-xl border bg-white/50">
                  <div className="flex-1">
                    <Label className="text-base font-bold">{setting.label}</Label>
                    <p className="text-xs text-muted-foreground">{setting.desc}</p>
                  </div>
                  <Switch
                    checked={systemSettings[setting.key]}
                    onCheckedChange={(checked) =>
                      setSystemSettings({ ...systemSettings, [setting.key]: checked })
                    }
                  />
                </div>
              ))}

              <div className="pt-6 border-t flex justify-end">
                <Button className="px-10 h-11 font-bold shadow-xl" onClick={handleUpdateSettings}>Apply Protocols</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
};
