import api from "./axios";

export const getEmployees = (page = 0, size = 10, search = "", department = "") =>
    api.get(`/employees?page=${page}&size=${size}&search=${search}&department=${department}`);

export const createEmployee = (data) =>
    api.post("/employees", data);

export const updateEmployee = (id, data) =>
    api.put(`/employees/${id}`, data);

export const getEmployeeById = (id) =>
    api.get(`/employees/${id}`);

export const deleteEmployee = (id) =>
    api.delete(`/employees/${id}`);

export const getAllEmployees = () =>
    api.get("/employees/all");


