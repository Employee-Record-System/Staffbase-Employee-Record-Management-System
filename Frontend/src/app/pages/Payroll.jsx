import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog.jsx';
import { DollarSign, FileText, Download, TrendingUp, CreditCard, PieChart, ArrowUpRight, ArrowDownRight, Info, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext.jsx';
import * as payrollApi from '../../api/payroll';

export const Payroll = () => {
    const { user } = useAuth();
    const [salaries, setSalaries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isTaxDialogOpen, setIsTaxDialogOpen] = useState(false);

    useEffect(() => {
        fetchSalaries();
    }, [user?.id]);

    const fetchSalaries = async () => {
        try {
            const res = await payrollApi.getMyPayroll();
            setSalaries(res.data.data || []);
        } catch (error) {
            console.error("Failed to fetch salary records", error);
        } finally {
            setLoading(false);
        }
    };

    const latestSalary = salaries.length > 0 ? salaries[0] : null;

    const handleDownload = async (id) => {
        try {
            toast.loading("Downloading payslip...");
            const response = await payrollApi.downloadPayslip(id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `payslip_${id}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.dismiss();
            toast.success("Payslip downloaded");
        } catch (error) {
            toast.dismiss();
            toast.error("Failed to download payslip");
        }
    };

    const handleAnnualStatement = async () => {
        try {
            toast.loading("Generating annual statement...");
            const year = new Date().getFullYear();
            const response = await payrollApi.downloadAnnualStatement(year);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `annual_statement_${year}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.dismiss();
            toast.success("Annual statement downloaded");
        } catch (error) {
            toast.dismiss();
            toast.error("Failed to download annual statement");
        }
    };

    const annualProjection = {
        gross: (latestSalary?.grossSalary || 0) * 12,
        tax: (latestSalary?.incomeTax || 0) * 12,
        pf: (latestSalary?.pfDeduction || 0) * 12,
        net: (latestSalary?.netSalary || 0) * 12,
        period: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`
    };

    if (loading) return <div className="p-10 text-center text-gray-400">Loading payroll information...</div>;

    return (
        <div className="p-6 space-y-6 bg-gray-50/50 dark:bg-transparent min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Payroll & Compensation</h1>
                    <p className="text-gray-500">Overview of your earnings and deductions</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        className="gap-2 bg-white dark:bg-gray-900 shadow-sm"
                        onClick={() => setIsTaxDialogOpen(true)}
                    >
                        <TrendingUp className="w-4 h-4" />
                        Tax Projections
                    </Button>
                    <Button className="gap-2 shadow-lg bg-teal-600 hover:bg-teal-700" onClick={handleAnnualStatement}>
                        <Download className="w-4 h-4" />
                        Annual Statement
                    </Button>
                </div>
            </div>

            <Dialog open={isTaxDialogOpen} onOpenChange={setIsTaxDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-teal-600" />
                            Annual Tax Projection ({annualProjection.period})
                        </DialogTitle>
                        <DialogDescription>
                            Estimated calculation based on your current compensation structure.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <Card className="bg-slate-50 border-none">
                            <CardContent className="pt-6">
                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Projected Annual Gross</p>
                                <h3 className="text-3xl font-black text-slate-800">₹{annualProjection.gross.toLocaleString()}</h3>
                            </CardContent>
                        </Card>
                        <Card className="bg-teal-600 text-white border-none">
                            <CardContent className="pt-6">
                                <p className="text-xs opacity-70 uppercase font-bold mb-1">Projected Net Payout</p>
                                <h3 className="text-3xl font-black">₹{annualProjection.net.toLocaleString()}</h3>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-4 mt-6">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                            <Info className="w-4 h-4 text-blue-500" />
                            Tax Liability Breakdown
                        </h4>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 rounded-lg border border-dashed">
                                <span className="text-gray-500">Estimated Annual TDS</span>
                                <span className="font-bold text-red-500">-₹{annualProjection.tax.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-lg border border-dashed">
                                <span className="text-gray-500">Estimated Annual PF contribution</span>
                                <span className="font-bold text-red-500">-₹{annualProjection.pf.toLocaleString()}</span>
                            </div>
                            <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl flex gap-3 text-xs text-teal-800 dark:text-teal-200">
                                <ShieldCheck className="w-5 h-5 shrink-0" />
                                <p>These projections are based on standard tax slabs and your last processed salary. Actual tax liability may vary based on investments and declarations.</p>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-teal-600 to-teal-800 text-white border-none shadow-xl col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium opacity-80 uppercase tracking-widest flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            Net Take Home (Last Month)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <h2 className="text-5xl font-black">₹{latestSalary?.netSalary?.toLocaleString() || "0.00"}</h2>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                <p className="text-[10px] uppercase opacity-60 font-bold mb-1">Gross Pay</p>
                                <p className="font-bold flex items-center gap-1">
                                    <ArrowUpRight className="w-3 h-3 text-green-300" />
                                    ₹{latestSalary?.grossSalary?.toLocaleString() || "0.00"}
                                </p>
                            </div>
                            <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                <p className="text-[10px] uppercase opacity-60 font-bold mb-1">Total Deductions</p>
                                <p className="font-bold flex items-center gap-1">
                                    <ArrowDownRight className="w-3 h-3 text-red-300" />
                                    ₹{latestSalary?.totalDeductions?.toLocaleString() || "0.00"}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-gray-400">Deduction Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">Provident Fund (PF)</span>
                            <span className="font-semibold text-red-500">-₹{latestSalary?.pfDeduction || 0}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">Income Tax (TDS)</span>
                            <span className="font-semibold text-red-500">-₹{latestSalary?.incomeTax || 0}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">Professional Tax</span>
                            <span className="font-semibold text-red-500">-₹{latestSalary?.professionalTax || 0}</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full mt-4">
                            <div className="bg-red-400 h-full rounded-full" style={{ width: '35%' }}></div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-bold uppercase tracking-widest text-gray-400">Payment Credited To</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center pt-4 text-center">
                        <div className="p-4 bg-teal-50 dark:bg-teal-900/30 rounded-full mb-3">
                            <CreditCard className="w-8 h-8 text-teal-600" />
                        </div>
                        <p className="font-bold text-sm">Chase Bank N.A.</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">XXXX 4567 • SAVINGS</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="shadow-md border-none ring-1 ring-gray-100 dark:ring-gray-800 overflow-hidden">
                <CardHeader className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Salary History</CardTitle>
                            <CardDescription>View and download your historical payout records</CardDescription>
                        </div>
                        <PieChart className="w-5 h-5 text-gray-300" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-100/50 dark:bg-transparent">
                                    <TableHead className="font-bold">Period</TableHead>
                                    <TableHead className="font-bold text-center">Gross Pay</TableHead>
                                    <TableHead className="font-bold text-center">HRA</TableHead>
                                    <TableHead className="font-bold text-center">Medical</TableHead>
                                    <TableHead className="font-bold text-center text-red-500">PF</TableHead>
                                    <TableHead className="font-bold text-center text-red-500">Tax</TableHead>
                                    <TableHead className="font-bold text-center">Net Amount</TableHead>
                                    <TableHead className="font-bold">Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {salaries.map((s, i) => (
                                    <TableRow key={i} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                                        <TableCell className="font-bold text-teal-700 dark:text-teal-400">{s.payPeriod}</TableCell>
                                        <TableCell className="text-center font-medium">₹{s.grossSalary?.toLocaleString()}</TableCell>
                                        <TableCell className="text-center text-gray-500 text-xs">₹{s.hra?.toLocaleString()}</TableCell>
                                        <TableCell className="text-center text-gray-500 text-xs">₹{s.medicalAllowance?.toLocaleString()}</TableCell>
                                        <TableCell className="text-center text-red-400 text-xs">-₹{s.pfDeduction?.toLocaleString()}</TableCell>
                                        <TableCell className="text-center text-red-400 text-xs">-₹{s.incomeTax?.toLocaleString()}</TableCell>
                                        <TableCell className="text-center font-black text-gray-900 dark:text-white">
                                            ₹{s.netSalary?.toLocaleString()}
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={s.status === 'SUCCESS' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' : 'bg-yellow-100 text-yellow-700'}>
                                                {s.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-700 hover:bg-teal-50" onClick={() => handleDownload(s.id)}>
                                                <FileText className="w-4 h-4 mr-2" />
                                                PDF
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {salaries.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={9} className="text-center py-20 text-gray-500">
                                            <div className="flex flex-col items-center gap-2">
                                                <FileText className="w-10 h-10 opacity-20" />
                                                <p>No historical payroll records found for your account.</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};


