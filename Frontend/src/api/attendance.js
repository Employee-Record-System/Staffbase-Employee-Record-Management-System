import axios from './axios';

export const checkIn = () => axios.post('/attendance/check-in');
export const checkOut = () => axios.post('/attendance/check-out');
export const getMyAttendance = () => axios.get('/attendance/my');
export const getEmployeeAttendance = (id) => axios.get(`/attendance/employee/${id}`);
export const logManualAttendance = (data) => axios.post('/attendance', data);

export const downloadAttendanceCSV = () => {
    return axios.get('/attendance/my/csv', {
        responseType: 'blob',
    });
};
