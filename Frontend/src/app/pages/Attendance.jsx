import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Clock, MapPin, CheckCircle, AlertCircle, LogOut, LogIn, Calendar, Timer } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext.jsx';
import * as attendanceApi from '../../api/attendance';

export const Attendance = () => {
    const { user } = useAuth();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [attendanceLog, setAttendanceLog] = useState([]);
    const [loading, setLoading] = useState(false);
    const [todayRecord, setTodayRecord] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        fetchAttendance();
        return () => clearInterval(timer);
    }, []);

    const fetchAttendance = async () => {
        try {
            const res = await attendanceApi.getMyAttendance();
            const logs = res.data.data || [];
            setAttendanceLog(logs);

            const today = new Date().toISOString().split('T')[0];
            const todayRec = logs.find(r => r.date === today);
            setTodayRecord(todayRec);
        } catch (error) {
            console.error("Failed to fetch attendance", error);
        }
    };

    const handleCheckIn = async () => {
        setLoading(true);
        try {
            await attendanceApi.checkIn();
            toast.success("Checked in successfully");
            fetchAttendance();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to check in");
        } finally {
            setLoading(false);
        }
    };

    const handleCheckOut = async () => {
        setLoading(true);
        try {
            await attendanceApi.checkOut();
            toast.success("Checked out successfully");
            fetchAttendance();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to check out");
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadCSV = async () => {
        try {
            toast.info("Generating report...");
            const res = await attendanceApi.downloadAttendanceCSV();
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/csv' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'attendance_history.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            toast.success("Attendance report downloaded");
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

    const isCheckedIn = todayRecord && !todayRecord.checkOut;
    const isCompleted = todayRecord && todayRecord.checkOut;

    return (
        <div className="p-6 space-y-6">
            <header className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">Time & Attendance</h1>
                <p className="text-muted-foreground italic">Track your work hours and presence</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                { }
                <Card className="lg:col-span-1 border-primary/20 bg-primary/5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Timer className="w-24 h-24" />
                    </div>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" />
                            Digital Punch Clock
                        </CardTitle>
                        <CardDescription>Shift: 09:00 AM - 18:00 PM</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-6 space-y-6">
                        <div className="text-center">
                            <h2 className="text-5xl font-black tracking-tighter text-slate-800 dark:text-slate-100">
                                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </h2>
                            <p className="text-primary font-semibold mt-2 uppercase tracking-widest text-xs">
                                {currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-4 w-full px-4">
                            {!isCompleted ? (
                                <Button
                                    size="lg"
                                    className={`w-full h-16 text-lg font-bold transition-all shadow-lg hover:shadow-xl rounded-2xl ${isCheckedIn ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary/90'}`}
                                    onClick={isCheckedIn ? handleCheckOut : handleCheckIn}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        "Processing..."
                                    ) : isCheckedIn ? (
                                        <div className="flex items-center gap-2"><LogOut /> End Day</div>
                                    ) : (
                                        <div className="flex items-center gap-2"><LogIn /> Start Day</div>
                                    )}
                                </Button>
                            ) : (
                                <div className="w-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-4 rounded-2xl flex flex-col items-center gap-1 border border-green-200 dark:border-green-800">
                                    <CheckCircle className="w-8 h-8" />
                                    <span className="font-bold">Shift Completed</span>
                                    <span className="text-xs opacity-80">Total Hours: {todayRecord.workHours?.toFixed(1)}h</span>
                                </div>
                            )}

                            <div className="flex flex-col gap-2 w-full">
                                {todayRecord?.checkIn && (
                                    <div className="flex justify-between text-xs font-medium text-slate-500 bg-white/50 p-2 rounded-lg border">
                                        <span>Punch In:</span>
                                        <span className="text-slate-900 dark:text-slate-100">{todayRecord.checkIn}</span>
                                    </div>
                                )}
                                {todayRecord?.checkOut && (
                                    <div className="flex justify-between text-xs font-medium text-slate-500 bg-white/50 p-2 rounded-lg border">
                                        <span>Punch Out:</span>
                                        <span className="text-slate-900 dark:text-slate-100">{todayRecord.checkOut}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                { }
                <div className="lg:col-span-2 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Card className="bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Attendance Rate</p>
                                        <h3 className="text-3xl font-bold mt-1">96.4%</h3>
                                        <p className="text-xs text-emerald-600 mt-1">Excellent Performance</p>
                                    </div>
                                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900 rounded-2xl">
                                        <CheckCircle className="w-6 h-6 text-emerald-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-amber-50/50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Late Check-ins</p>
                                        <h3 className="text-3xl font-bold mt-1">
                                            {attendanceLog.filter(l => l.status === 'LATE').length}
                                        </h3>
                                        <p className="text-xs text-amber-600 mt-1">Keep it up!</p>
                                    </div>
                                    <div className="p-3 bg-amber-100 dark:bg-amber-900 rounded-2xl">
                                        <AlertCircle className="w-6 h-6 text-amber-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="shadow-sm border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg">Monthly Breakdown</CardTitle>
                                <CardDescription>Last 30 days of data</CardDescription>
                            </div>
                            <button
                                className="text-xs text-primary font-medium hover:underline"
                                onClick={handleDownloadCSV}
                            >
                                Download CSV
                            </button>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Times</TableHead>
                                        <TableHead>Hours</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {attendanceLog.slice(0, 5).map((log, i) => (
                                        <TableRow key={i} className="hover:bg-slate-50/50">
                                            <TableCell className="font-semibold text-xs">{log.date}</TableCell>
                                            <TableCell className="text-xs text-slate-500">
                                                {log.checkIn} - {log.checkOut || 'Active'}
                                            </TableCell>
                                            <TableCell className="text-xs font-mono">
                                                {log.workHours ? log.workHours.toFixed(1) + 'h' : '--'}
                                            </TableCell>
                                            <TableCell>
                                                <Badge className="text-[10px]" variant={
                                                    log.status === 'PRESENT' ? 'success' :
                                                        (log.status === 'LATE' ? 'warning' : 'destructive')
                                                }>
                                                    {log.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {attendanceLog.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center py-8 text-slate-400 italic text-sm">
                                                No attendance logs found for this period.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Complete Attendance History
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Check In</TableHead>
                                <TableHead>Check Out</TableHead>
                                <TableHead>Work Hours</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Remarks</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendanceLog.map((log, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{log.date}</TableCell>
                                    <TableCell>{log.checkIn || '-'}</TableCell>
                                    <TableCell>{log.checkOut || '-'}</TableCell>
                                    <TableCell className="font-mono">{log.workHours ? log.workHours.toFixed(2) + ' h' : '-'}</TableCell>
                                    <TableCell>
                                        <Badge variant={log.status === 'PRESENT' ? 'success' : (log.status === 'LATE' ? 'warning' : 'destructive')}>
                                            {log.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-slate-500 text-xs">{log.remarks || 'Web punch'}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};


