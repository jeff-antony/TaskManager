import axios from 'axios';
import { API_URL } from '../config/ApiConfig';



export const getAllEmployees = async () => {
  try {
    const response = await axios.get(`${API_URL}/employees/all`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Alias for getAllEmployees to maintain backward compatibility
export const getEmployees = getAllEmployees;

export const getEmployeeById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/employees/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createEmployee = async (employeeData) => {
  try {
    const response = await axios.post(`${API_URL}/employees/add`, employeeData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Alias for createEmployee to maintain backward compatibility
export const addEmployee = createEmployee;

export const updateEmployee = async (employeeData) => {
  try {
    const response = await axios.put(`${API_URL}/employees/update/${employeeData.Id}`, employeeData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteEmployee = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/employees/delete/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getEmployeesByRole = async (roleId) => {
  try {
    const response = await axios.get(`${API_URL}/employees/role/${roleId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
