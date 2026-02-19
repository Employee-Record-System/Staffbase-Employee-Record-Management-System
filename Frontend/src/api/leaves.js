import axios from './axios';

export const applyLeave = (data) => axios.post('/leaves/apply', data);
export const takeLeaveAction = (id, data) => axios.post(`/leaves/${id}/action`, data);
export const getEmployeeLeaves = (id) => axios.get(`/leaves/employee/${id}`);
export const getAllLeaves = () => axios.get('/leaves');
export const getLeaveBalances = (id) => axios.get(`/leaves/balances/${id}`);


