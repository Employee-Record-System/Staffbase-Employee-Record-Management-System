import axios from './axios';

export const importEmployees = (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post('/admin/import/employees', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const downloadEmployeeReport = () => {
    return axios.get('/reports/employees/csv', {
        responseType: 'blob',
    });
};

// Designations
export const getAllDesignations = () => axios.get('/admin/designations');
export const addDesignation = (data) => axios.post('/admin/designations', data);
export const deleteDesignation = (id) => axios.delete(`/admin/designations/${id}`);

// Locations
export const getAllLocations = () => axios.get('/admin/locations');
export const addLocation = (data) => axios.post('/admin/locations', data);
export const deleteLocation = (id) => axios.delete(`/admin/locations/${id}`);

// System Settings
export const getSystemSettings = () => axios.get('/admin/settings');
export const updateSystemSettings = (settings) => axios.post('/admin/settings', settings);

// Departments
export const getAllDepartments = () => axios.get('/departments');
export const addDepartment = (data) => axios.post('/departments', data);
export const deleteDepartment = (id) => axios.delete(`/departments/${id}`);
