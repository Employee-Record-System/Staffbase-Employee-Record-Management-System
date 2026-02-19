import axios from './axios';

export const generatePayroll = (employeeId, month) => axios.post(`/payroll/generate?employeeId=${employeeId}&month=${month}`);
export const getMyPayroll = () => axios.get('/payroll/my');
export const getEmployeeSalaries = (id) => axios.get(`/payroll/employee/${id}`);
export const calculateSalaryPreview = (employeeId, basicSalary) =>
    axios.get(`/payroll/calculate?employeeId=${employeeId}&basicSalary=${basicSalary}`);

export const processPayroll = (data) => axios.post('/payroll/process', data);

export const downloadPayslip = (payrollId) => axios.get(`/payroll/download/${payrollId}`, { responseType: 'blob' });
export const downloadAnnualStatement = (year) => axios.get(`/payroll/my/annual-statement/${year}`, { responseType: 'blob' });
export const downloadAnnualStatementByEmployee = (employeeId, year) => axios.get(`/payroll/annual-statement/${employeeId}/${year}`, { responseType: 'blob' });
