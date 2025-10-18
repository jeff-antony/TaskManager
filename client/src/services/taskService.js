import axios from 'axios';
import { API_URL } from '../config/ApiConfig';
import { toast } from 'sonner';

// Helper function to handle API errors
const handleApiError = (error) => {
  const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
  toast.error(errorMessage);
  throw new Error(errorMessage);
};

export const getTasks = async () => {
  try {
    const response = await axios.get(`${API_URL}/tasks`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getSprintTasks = async (sprintId) => {
  try {
    const response = await axios.get(`${API_URL}/tasks/sprint/${sprintId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await axios.post(`${API_URL}/tasks`, taskData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to create task');
  }
};

export const updateTask = async (taskId, taskData) => {
  try {
    const response = await axios.put(`${API_URL}/tasks/${taskId}`, taskData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update task');
  }
};

export const deleteTask = async (taskId) => {
  try {
    const response = await axios.delete(`${API_URL}/tasks/${taskId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete task');
  }
};

export const getTaskStatistics = async () => {
  try {
    const response = await axios.get(`${API_URL}/tasks/statistics`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getTaskPriorityStatistics = async () => {
  try {
    const response = await axios.get(`${API_URL}/tasks/priority-statistics`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};


