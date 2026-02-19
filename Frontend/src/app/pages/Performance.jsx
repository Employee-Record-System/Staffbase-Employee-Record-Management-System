import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Progress } from '../components/ui/progress.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Label } from '../components/ui/label.jsx';
import { Input } from '../components/ui/input.jsx';
import { Textarea } from '../components/ui/textarea.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Star, TrendingUp, Target, Award, MessageSquare, Plus, ChevronRight, Zap, CheckCircle, Trash2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useAuth } from '../context/AuthContext.jsx';
import { toast } from 'sonner';
import * as performanceApi from '../../api/performance';

export const Performance = () => {
    const { user } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [goalDialogOpen, setGoalDialogOpen] = useState(false);
    const [submittingGoal, setSubmittingGoal] = useState(false);
    const [goalForm, setGoalForm] = useState({
        title: '',
        description: '',
        targetDate: '',
        status: 'IN_PROGRESS',
        weightage: 50
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (user?.id) {
                const [reviewRes, goalRes] = await Promise.all([
                    performanceApi.getEmployeeReviews(user.id),
                    performanceApi.getMyGoals()
                ]);
                setReviews(reviewRes.data.data || []);
                setGoals(goalRes.data.data || []);
            }
        } catch (error) {
            console.error("Failed to fetch performance data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddGoal = async () => {
        if (!goalForm.title || !goalForm.targetDate) {
            toast.error("Please fill in the title and target date");
            return;
        }
        setSubmittingGoal(true);
        try {
            await performanceApi.createGoal({
                ...goalForm,
                weightage: parseInt(goalForm.weightage) || 50
            });
            toast.success("Goal added successfully!");
            setGoalDialogOpen(false);
            setGoalForm({ title: '', description: '', targetDate: '', status: 'IN_PROGRESS', weightage: 50 });
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to add goal");
        } finally {
            setSubmittingGoal(false);
        }
    };

    const handleDeleteGoal = async (goalId) => {
        try {
            await performanceApi.deleteGoal(goalId);
            toast.success("Goal removed");
            fetchData();
        } catch (error) {
            toast.error("Failed to delete goal");
        }
    };

    const handleUpdateGoalStatus = async (goalId, status) => {
        try {
            await performanceApi.updateGoalStatus(goalId, status);
            toast.success("Goal status updated");
            fetchData();
        } catch (error) {
            toast.error("Failed to update goal status");
        }
    };

    const latestReview = reviews[0];
    const chartData = [...reviews].reverse().map(r => ({
        period: r.period,
        score: r.overallScore
    }));

    const getGoalStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED': return 'bg-green-100 text-green-700';
            case 'IN_PROGRESS': return 'bg-blue-100 text-blue-700';
            case 'NOT_STARTED': return 'bg-gray-100 text-gray-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) return <div className="p-6 text-center text-primary font-bold">Loading Performance metrics...</div>;

    return (
        <div className="p-6 space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Growth & Performance</h1>
                    <p className="text-muted-foreground italic">Continuous feedback and career development path</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <MessageSquare className="w-4 h-4" /> Request Feedback
                    </Button>
                    <Dialog open={goalDialogOpen} onOpenChange={setGoalDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2 shadow-lg">
                                <Plus className="w-4 h-4" /> Add Goal
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Set a New Goal</DialogTitle>
                                <DialogDescription>Define a performance goal to track your progress.</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label>Goal Title *</Label>
                                    <Input
                                        placeholder="e.g., Complete React certification"
                                        value={goalForm.title}
                                        onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Textarea
                                        placeholder="Describe the goal in detail..."
                                        value={goalForm.description}
                                        onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Target Date *</Label>
                                        <Input
                                            type="date"
                                            value={goalForm.targetDate}
                                            onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Weightage (%)</Label>
                                        <Input
                                            type="number"
                                            min="1"
                                            max="100"
                                            value={goalForm.weightage}
                                            onChange={(e) => setGoalForm({ ...goalForm, weightage: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Select value={goalForm.status} onValueChange={(val) => setGoalForm({ ...goalForm, status: val })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="NOT_STARTED">Not Started</SelectItem>
                                            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                            <SelectItem value="COMPLETED">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button className="w-full h-12 mt-2" onClick={handleAddGoal} disabled={submittingGoal}>
                                    {submittingGoal ? "Saving..." : "Save Goal"}
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-12 opacity-10">
                        <TrendingUp className="w-48 h-48" />
                    </div>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle className="text-white">Performance Index</CardTitle>
                                <CardDescription className="text-slate-400">Calculated based on latest Q assessment</CardDescription>
                            </div>
                            <Badge className="bg-emerald-500 text-white border-none px-3 py-1">
                                {latestReview ? 'Elite' : 'Pending'}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="relative w-40 h-40 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90">
                                    <circle cx="80" cy="80" r="72" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                                    <circle
                                        cx="80" cy="80" r="72"
                                        fill="transparent"
                                        stroke="#10b981"
                                        strokeWidth="12"
                                        strokeDasharray={452.3}
                                        strokeDashoffset={452.3 - (452.3 * (latestReview?.overallScore || 0) / 10)}
                                        strokeLinecap="round"
                                        style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-5xl font-black">{latestReview?.overallScore?.toFixed(1) || '0.0'}</span>
                                    <span className="text-[10px] uppercase font-bold text-slate-400">Out of 10</span>
                                </div>
                            </div>

                            <div className="flex-1 w-full space-y-5">
                                {[
                                    { label: 'Technical Skills', val: latestReview?.technicalSkills || 0 },
                                    { label: 'Teamwork', val: latestReview?.teamwork || 0 },
                                    { label: 'Reliability', val: latestReview?.reliability || 0 }
                                ].map(skill => (
                                    <div key={skill.label}>
                                        <div className="flex justify-between text-[10px] font-bold mb-1.5 uppercase tracking-widest text-slate-400">
                                            <span>{skill.label}</span>
                                            <span>{skill.val}/10</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-emerald-500 rounded-full"
                                                style={{ width: `${skill.val * 10}%`, transition: 'width 1.5s ease-out' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-slate-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="w-5 h-5 text-amber-500" />
                            Career Milestone
                        </CardTitle>
                        <CardDescription>Progression to Principal Role</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                            <div className="mt-1 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                                <Zap className="w-4 h-4 text-amber-500" />
                            </div>
                            <div>
                                <p className="text-sm font-bold">Promotion Eligible</p>
                                <p className="text-xs text-slate-500 mt-0.5">Maintain 9.0+ score for 2 consecutive quarters.</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-semibold">
                                <span>Path Progression</span>
                                <span>72%</span>
                            </div>
                            <Progress value={72} className="h-2" />
                            <p className="text-[10px] text-slate-400 text-center italic">Projected review date: Dec 15, 2024</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Historical Velocity</CardTitle>
                        <CardDescription>Month-on-month performance trend</CardDescription>
                    </CardHeader>
                    <CardContent className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                <Tooltip />
                                <Area type="monotone" dataKey="score" stroke="#0d9488" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Target className="w-5 h-5 text-indigo-500" />
                            My Goals ({goals.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                            {goals.length > 0 ? goals.map((goal) => (
                                <div key={goal.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 group transition-all">
                                    <div className="w-5 h-5 rounded-md border-2 border-primary flex items-center justify-center shrink-0">
                                        {goal.status === 'COMPLETED' && <CheckCircle className="w-3.5 h-3.5 text-primary" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{goal.title}</p>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${getGoalStatusColor(goal.status)}`}>
                                                {goal.status?.replace('_', ' ')}
                                            </span>
                                            {goal.targetDate && (
                                                <span className="text-[10px] text-slate-400">Due: {goal.targetDate}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {goal.status !== 'COMPLETED' && (
                                            <button
                                                onClick={() => handleUpdateGoalStatus(goal.id, 'COMPLETED')}
                                                className="p-1 text-green-600 hover:bg-green-50 rounded"
                                                title="Mark complete"
                                            >
                                                <CheckCircle className="w-3.5 h-3.5" />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDeleteGoal(goal.id)}
                                            className="p-1 text-red-500 hover:bg-red-50 rounded"
                                            title="Delete goal"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-center py-10 text-slate-400 italic text-sm">No goals defined yet. Click "Add Goal" to get started.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50/50">
                    <CardTitle className="text-lg">Full Assessment History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Period</TableHead>
                                <TableHead>Overall Score</TableHead>
                                <TableHead>Reviewer</TableHead>
                                <TableHead>Key Feedback</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reviews.map((r, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-bold">{r.period}</TableCell>
                                    <TableCell>
                                        <Badge variant={r.overallScore >= 8 ? 'success' : (r.overallScore >= 6 ? 'warning' : 'destructive')}>
                                            {r.overallScore.toFixed(1)} / 10
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">{r.reviewerName}</TableCell>
                                    <TableCell className="text-xs text-slate-500 max-w-xs truncate">{r.feedback}</TableCell>
                                </TableRow>
                            ))}
                            {reviews.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-10 text-slate-400 italic">
                                        No performance reviews yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};
