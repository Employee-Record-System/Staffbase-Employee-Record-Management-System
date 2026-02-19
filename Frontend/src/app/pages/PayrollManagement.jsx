import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table.jsx';
import { Search, Percent, Calculator, CheckCircle2, AlertCircle, DollarSign, Wallet, Receipt, Trash2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { getAllEmployees } from '../../api/employees';
import * as payrollApi from '../../api/payroll';

export const PayrollManagement = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [basicSalary, setBasicSalary] = useState('');
    const [payrollData, setPayrollData] = useState({
        hra: 0,
        conveyanceAllowance: 0,
        medicalAllowance: 0,
        specialAllowance: 0,
        bonus: 0,
        pfDeduction: 0,
        professionalTax: 0,
        incomeTax: 0,
        otherDeductions: 0,
        grossSalary: 0,
        totalDeductions: 0,
        netSalary: 0,
        payPeriod: new Date().toLocaleString('default', { month: 'long', year: 'numeric' })
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [isCalculating, setIsCalculating] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadEmployees();
    }, []);

    useEffect(() => {
        if (selectedEmployee) {
            setBasicSalary(selectedEmployee.baseSalary?.toString() || '');

            setPayrollData(prev => ({
                ...prev,
                hra: 0,
                conveyanceAllowance: 0,
                medicalAllowance: 0,
                specialAllowance: 0,
                bonus: 0,
                pfDeduction: 0,
                professionalTax: 0,
                incomeTax: 0,
                otherDeductions: 0,
                grossSalary: 0,
                totalDeductions: 0,
                netSalary: 0
            }));
        }
    }, [selectedEmployee]);

    const loadEmployees = async () => {
        try {
            const res = await getAllEmployees();
            setEmployees(res.data.data || []);
        } catch (err) {
            toast.error("Failed to load employees");
        }
    };

    const handleCalculate = async () => {
        if (!selectedEmployee || !basicSalary) {
            toast.error("Please select an employee and enter basic salary");
            return;
        }
        setIsCalculating(true);
        try {
            const res = await payrollApi.calculateSalaryPreview(selectedEmployee.id, parseFloat(basicSalary));
            setPayrollData({ ...res.data.data, payPeriod: payrollData.payPeriod });
            toast.success("Calculation preview generated!");
        } catch (err) {
            toast.error("Calculation failed");
        } finally {
            setIsCalculating(false);
        }
    };

    const handleProcess = async () => {
        if (!selectedEmployee) return;
        setIsSubmitting(true);
        try {
            const request = {
                employeeId: selectedEmployee.id,
                basicSalary: parseFloat(basicSalary),
                hra: payrollData.hra,
                conveyanceAllowance: payrollData.conveyanceAllowance,
                medicalAllowance: payrollData.medicalAllowance,
                specialAllowance: payrollData.specialAllowance,
                bonus: payrollData.bonus,
                pfDeduction: payrollData.pfDeduction,
                professionalTax: payrollData.professionalTax,
                incomeTax: payrollData.incomeTax,
                otherDeductions: payrollData.otherDeductions,
                payDate: new Date().toISOString().split('T')[0],
                payPeriod: payrollData.payPeriod,
                status: 'SUCCESS'
            };
            await payrollApi.processPayroll(request);
            toast.success(`Payroll processed for ${selectedEmployee.firstName}`);
            setSelectedEmployee(null);
            setBasicSalary('');
        } catch (err) {
            toast.error("Payroll processing failed");
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredEmployees = employees.filter(e =>
        (e.firstName + ' ' + e.lastName).toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Payroll Management</h1>
                    <p className="text-gray-500 text-sm">Automate salary calculations and process monthly payrolls</p>
                </div>
                <div className="flex gap-4 p-2 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                    <div className="text-right">
                        <p className="text-[10px] uppercase font-bold text-gray-400">Payroll Cycle</p>
                        <p className="text-xs font-bold text-teal-600">{payrollData.payPeriod}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                { }
                <Card className="lg:col-span-1 border-none shadow-lg shadow-gray-200/50 dark:shadow-none">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Search className="w-5 h-5 text-gray-400" />
                            Select Employee
                        </CardTitle>
                        <div className="mt-2">
                            <Input
                                placeholder="Search employee..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-gray-50 border-none"
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="h-[500px] overflow-y-auto px-2">
                        <div className="space-y-1">
                            {filteredEmployees.map(emp => (
                                <button
                                    key={emp.id}
                                    onClick={() => setSelectedEmployee(emp)}
                                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${selectedEmployee?.id === emp.id
                                        ? 'bg-teal-600 text-white shadow-md'
                                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${selectedEmployee?.id === emp.id ? 'bg-white/20' : 'bg-teal-100 text-teal-700'
                                        }`}>
                                        {emp.firstName.charAt(0)}{emp.lastName.charAt(0)}
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-semibold">{emp.firstName} {emp.lastName}</p>
                                        <p className={`text-[10px] ${selectedEmployee?.id === emp.id ? 'text-white/70' : 'text-gray-400'}`}>
                                            {emp.jobTitle}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                { }
                <div className="lg:col-span-2 space-y-6">
                    {selectedEmployee ? (
                        <>
                            <Card className="border-none shadow-lg">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                    <div>
                                        <CardTitle>Processing for {selectedEmployee.firstName} {selectedEmployee.lastName}</CardTitle>
                                        <CardDescription>Enter the basic salary to generate suggested breakdown</CardDescription>
                                    </div>
                                    <Badge variant="outline" className="text-teal-600 border-teal-200 uppercase text-[10px]">
                                        {selectedEmployee.employmentType}
                                    </Badge>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex gap-4 items-end">
                                        <div className="flex-1 space-y-2">
                                            <Label>Monthly Basic Salary (₹)</Label>
                                            <div className="relative">
                                                <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                                <Input
                                                    type="number"
                                                    className="pl-9 text-lg font-bold"
                                                    placeholder="e.g. 50000"
                                                    value={basicSalary}
                                                    onChange={(e) => setBasicSalary(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => {
                                                if (!basicSalary || isNaN(parseFloat(basicSalary))) {
                                                    toast.error("Please enter a valid numeric salary");
                                                    return;
                                                }
                                                handleCalculate();
                                            }}
                                            disabled={isCalculating}
                                            className="bg-gray-900 hover:bg-black text-white h-11 px-8 gap-2"
                                        >
                                            <Calculator className="w-4 h-4" />
                                            {isCalculating ? 'Calculating...' : 'Preview Breakdown'}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                { }
                                <Card className="border-none shadow-md overflow-hidden">
                                    <div className="h-1 bg-green-500" />
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm uppercase tracking-wider text-green-600 flex items-center gap-2">
                                            <Wallet className="w-4 h-4" /> Earnings
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 pt-4">
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">House Rent Allowance (HRA)</Label>
                                            <Input
                                                type="number"
                                                value={payrollData.hra}
                                                onChange={(e) => setPayrollData({ ...payrollData, hra: parseFloat(e.target.value) || 0 })}
                                                className="h-8 text-sm"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">Conveyance Allowance</Label>
                                            <Input type="number" value={payrollData.conveyanceAllowance} onChange={(e) => setPayrollData({ ...payrollData, conveyanceAllowance: parseFloat(e.target.value) || 0 })} className="h-8 text-sm" />
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">Medical & Special Allowance</Label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input type="number" value={payrollData.medicalAllowance} onChange={(e) => setPayrollData({ ...payrollData, medicalAllowance: parseFloat(e.target.value) || 0 })} className="h-8 text-sm" />
                                                <Input type="number" value={payrollData.specialAllowance} onChange={(e) => setPayrollData({ ...payrollData, specialAllowance: parseFloat(e.target.value) || 0 })} className="h-8 text-sm" />
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t flex justify-between">
                                            <span className="font-bold text-sm">Gross Salary</span>
                                            <span className="font-bold text-green-600">₹{payrollData.grossSalary?.toLocaleString()}</span>
                                        </div>
                                    </CardContent>
                                </Card>

                                { }
                                <Card className="border-none shadow-md overflow-hidden">
                                    <div className="h-1 bg-red-500" />
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm uppercase tracking-wider text-red-600 flex items-center gap-2">
                                            <Trash2 className="w-4 h-4" /> Deductions
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 pt-4">
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">Provident Fund (PF)</Label>
                                            <Input type="number" value={payrollData.pfDeduction} onChange={(e) => setPayrollData({ ...payrollData, pfDeduction: parseFloat(e.target.value) || 0 })} className="h-8 text-sm text-red-600" />
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">Income Tax (TDS)</Label>
                                            <Input type="number" value={payrollData.incomeTax} onChange={(e) => setPayrollData({ ...payrollData, incomeTax: parseFloat(e.target.value) || 0 })} className="h-8 text-sm text-red-600" />
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-xs text-gray-400">Professional Tax & Others</Label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input type="number" value={payrollData.professionalTax} onChange={(e) => setPayrollData({ ...payrollData, professionalTax: parseFloat(e.target.value) || 0 })} className="h-8 text-sm text-red-600" />
                                                <Input type="number" value={payrollData.otherDeductions} onChange={(e) => setPayrollData({ ...payrollData, otherDeductions: parseFloat(e.target.value) || 0 })} className="h-8 text-sm text-red-600" />
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t flex justify-between">
                                            <span className="font-bold text-sm">Total Deductions</span>
                                            <span className="font-bold text-red-600">-₹{payrollData.totalDeductions?.toLocaleString()}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <Card className="bg-teal-600 text-white border-none shadow-xl overflow-hidden relative">
                                <div className="absolute right-0 top-0 w-32 h-full bg-white/5 skew-x-12 translate-x-10" />
                                <CardContent className="p-6 flex items-center justify-between relative z-10">
                                    <div>
                                        <p className="text-xs uppercase font-bold opacity-70 tracking-widest">Final Net Payout</p>
                                        <h2 className="text-4xl font-black mt-1">₹{payrollData.netSalary?.toLocaleString()}</h2>
                                    </div>
                                    <Button
                                        onClick={handleProcess}
                                        disabled={isSubmitting || !payrollData.netSalary}
                                        className="bg-white text-teal-700 hover:bg-teal-50 px-10 py-6 rounded-2xl font-bold gap-2 text-lg shadow-2xl"
                                    >
                                        {isSubmitting ? 'Processing...' : 'Process Payroll'}
                                        <ArrowRight className="w-5 h-5" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </>
                    ) : (
                        <Card className="h-full border-dashed border-2 flex flex-col items-center justify-center p-20 text-center opacity-40">
                            <Receipt className="w-16 h-16 mb-4" />
                            <h3 className="text-xl font-bold">No Employee Selected</h3>
                            <p className="text-sm max-w-xs">Select an employee from the left panel to begin their monthly payroll processing</p>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};


