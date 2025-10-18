import axios from 'axios';
import { API_URL } from '../config/ApiConfig';

// Get the auth token from localStorage
const getAuthToken = () => {
    try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo?.token) {
            console.warn('No token found in userInfo');
            return null;
        }
        return userInfo.token;
    } catch (error) {
        console.error('Error getting auth token:', error);
        return null;
    }
};

// Create axios instance with auth header
const api = axios.create({
    baseURL: `${API_URL}/getEmployeeTask`,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            console.warn('No token available for request');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear user data and redirect to login
            localStorage.removeItem('userInfo');
            window.location.href = '/log-in';
        }
        return Promise.reject(error);
    }
);

// Get all tasks assigned to the employee
export const getEmployeeTasks = async () => {
    try {
        const response = await api.get('/employeeTasks');
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch tasks');
    }
};

// Update task status
export const updateTaskStatus = async (taskId, statusId, completedTime) => {
    try {
        const response = await api.put(`/employeeTasks/${taskId}/status`, {
            taskId: taskId,
            statusId: statusId,
            completedTime: completedTime
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to update task status');
    }
};
