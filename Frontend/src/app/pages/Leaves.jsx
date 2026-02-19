import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Plane, Calendar, Clock, CheckCircle, AlertCircle, Plus, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext.jsx';
import * as leavesApi from '../../api/leaves';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Label } from '../components/ui/label.jsx';
import { Input } from '../components/ui/input.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Textarea } from '../components/ui/textarea.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';

export const Leaves = () => {
    const { user } = useAuth();
    const [balances, setBalances] = useState([]);
    const [history, setHistory] = useState([]);
    const [teamLeaves, setTeamLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [formData, setFormData] = useState({
        leaveType: 'ANNUAL',
        startDate: '',
        endDate: '',
        reason: ''
    });

    const isManager = ['admin', 'manager', 'hr'].includes(user?.role?.toLowerCase());

    useEffect(() => {
        fetchData();
    }, [user]);

    const fetchData = async () => {
        try {
            const employeeId = user?.employeeUUID || user?.id; // Fallback to id if employeeUUID is missing
            if (employeeId) {
                const [balRes, histRes] = await Promise.all([
                    leavesApi.getLeaveBalances(employeeId),
                    leavesApi.getEmployeeLeaves(employeeId)
                ]);
                setBalances(balRes.data.data || []);
                setHistory(histRes.data.data || []);

                if (isManager) {
                    const allLeavesRes = await leavesApi.getAllLeaves();
                    setTeamLeaves(allLeavesRes.data.data || []);
                }
            }
        } catch (error) {
            console.error("Failed to fetch leave data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        if (!formData.startDate || !formData.endDate || !formData.reason) {
            toast.error("Please fill in all required fields");
            return;
        }

        setSubmitting(true);
        try {
            await leavesApi.applyLeave({
                ...formData,
                employeeId: user?.employeeUUID || user?.id
            });
            toast.success("Leave application submitted successfully!");
            setIsDialogOpen(false);
            setFormData({ leaveType: 'ANNUAL', startDate: '', endDate: '', reason: '' });
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to submit application");
        } finally {
            setSubmitting(false);
        }
    };

    const handleAction = async (id, status) => {
        try {
            await leavesApi.takeLeaveAction(id, { status, remarks: 'Processed by manager' });
            toast.success(`Leave request ${status.toLowerCase()}!`);
            fetchData();
        } catch (error) {
            toast.error("Failed to update leave status");
        }
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'APPROVED': return 'success';
            case 'REJECTED': return 'destructive';
            case 'PENDING': return 'warning';
            case 'IN PROCESS': return 'warning';
            default: return 'secondary';
        }
    };

    return (
        <div className="p-6 space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Time Off & Leaves</h1>
                    <p className="text-muted-foreground italic">Monitor your leave entitlements and history</p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg">
                            <Plus className="w-4 h-4" /> Request Leave
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Apply for Time Off</DialogTitle>
                            <DialogDescription>Submit your request for leave approval.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label>Leave Type</Label>
                                <Select value={formData.leaveType} onValueChange={(val) => setFormData({ ...formData, leaveType: val })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ANNUAL">Annual Leave</SelectItem>
                                        <SelectItem value="SICK">Sick Leave</SelectItem>
                                        <SelectItem value="CASUAL">Casual Leave</SelectItem>
                                        <SelectItem value="MATERNITY">Maternity Leave</SelectItem>
                                        <SelectItem value="PATERNITY">Paternity Leave</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Start Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>End Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.endDate}
                                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Reason / Remarks</Label>
                                <Textarea
                                    placeholder="Explain the purpose of your leave..."
                                    value={formData.reason}
                                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                />
                            </div>
                            <Button className="w-full h-12 mt-4" onClick={handleApply} disabled={submitting}>
                                {submitting ? "Processing..." : "Submit Application"}
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </header>

            <Tabs defaultValue="my-leaves" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="my-leaves">My Applications</TabsTrigger>
                    {isManager && <TabsTrigger value="team-requests">Team Requests</TabsTrigger>}
                </TabsList>

                <TabsContent value="my-leaves" className="space-y-6">
                    { }
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {balances.map((bal) => (
                            <Card key={bal.leaveType} className="border-none shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
                                <CardContent className="pt-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{bal.leaveType}</p>
                                            <h3 className="text-4xl font-black mt-2 text-slate-900 dark:text-slate-100">
                                                {bal.totalEntitled - bal.used - bal.pending}
                                                <span className="text-sm font-normal text-slate-400 ml-1">Remaining</span>
                                            </h3>
                                        </div>
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Plane className="w-5 h-5 text-primary" />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-4 text-xs font-medium border-t pt-4 border-slate-100 dark:border-slate-800">
                                        <span className="text-green-600">Used: {bal.used}</span>
                                        <span className="text-amber-600">Pending: {bal.pending}</span>
                                        <span className="text-slate-400">Total: {bal.totalEntitled}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        { }
                        <Card className="lg:col-span-2 shadow-sm">
                            <CardHeader>
                                <CardTitle>Application History</CardTitle>
                                <CardDescription>Status of your recent leave requests</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
                                        <TableRow>
                                            <TableHead>Type</TableHead>
                                            <TableHead>Duration</TableHead>
                                            <TableHead>Days</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {history.map((leave, i) => {
                                            const start = new Date(leave.startDate);
                                            const end = new Date(leave.endDate);
                                            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

                                            return (
                                                <TableRow key={i}>
                                                    <TableCell className="font-semibold">{leave.leaveType}</TableCell>
                                                    <TableCell>
                                                        <div className="text-xs">
                                                            <div>{leave.startDate}</div>
                                                            <div className="text-slate-400 line-through decoration-transparent"> - </div>
                                                            <div>{leave.endDate}</div>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="font-mono text-sm">{days}d</TableCell>
                                                    <TableCell>
                                                        <Badge variant={getStatusVariant(leave.status)}>
                                                            {leave.status === 'PENDING' ? 'IN PROCESS' : leave.status}
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                        {history.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={4} className="text-center py-10 text-slate-400">
                                                    No leave history found.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        { }
                        <div className="space-y-4">
                            <Card className="bg-primary/5 border-primary/20">
                                <CardHeader>
                                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-primary" />
                                        Leave Policy Reminder
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="text-xs space-y-2 text-slate-600 dark:text-slate-400">
                                    <p>• Apply at least 48 hours in advance for casual leaves.</p>
                                    <p>• Medical certificate required for sick leaves {'>'} 2 days.</p>
                                    <p>• Maximum carry-forward: 5 days per year.</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-bold">Quick Contact</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                                            <Clock className="w-4 h-4 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold">HR Helpdesk</p>
                                            <p className="text-[10px] text-slate-500">hr-support@staffbase.com</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                {isManager && (
                    <TabsContent value="team-requests">
                        <Card className="shadow-sm">
                            <CardHeader>
                                <CardTitle>Team Leave Requests</CardTitle>
                                <CardDescription>Pending approvals for your direct reports</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
                                        <TableRow>
                                            <TableHead>Employee</TableHead>
                                            <TableHead>Type</TableHead>
                                            <TableHead>Dates</TableHead>
                                            <TableHead>Reason</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {teamLeaves.filter(l => l.status === 'PENDING').map((leave) => (
                                            <TableRow key={leave.id}>
                                                <TableCell className="font-bold">{leave.employeeName}</TableCell>
                                                <TableCell>{leave.leaveType}</TableCell>
                                                <TableCell className="text-xs">
                                                    {leave.startDate} to {leave.endDate}
                                                </TableCell>
                                                <TableCell className="max-w-xs truncate text-xs text-slate-500" title={leave.reason}>
                                                    {leave.reason}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="warning">IN PROCESS</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8" onClick={() => handleAction(leave.id, 'APPROVED')}>
                                                            <CheckCircle className="w-4 h-4 mr-1" /> Approve
                                                        </Button>
                                                        <Button size="sm" variant="destructive" className="h-8" onClick={() => handleAction(leave.id, 'REJECTED')}>
                                                            <XCircle className="w-4 h-4 mr-1" /> Reject
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {teamLeaves.filter(l => l.status === 'PENDING').length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={6} className="text-center py-10 text-slate-400">
                                                    No pending requests found.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                )}
            </Tabs>
        </div>
    );
};


