import axiosInstance from './axiosInstance';

export const getEmployees = (search = '', page = 0, size = 10) =>
  axiosInstance.get(`/employees?search=${search}&page=${page}&size=${size}`);

export const getEmployeeById = (id) => axiosInstance.get(`/employees/${id}`);

export const createEmployee = (data) => axiosInstance.post('/employees', data);

export const updateEmployee = (id, data) => axiosInstance.put(`/employees/${id}`, data);

export const deleteEmployee = (id) => axiosInstance.delete(`/employees/${id}`);