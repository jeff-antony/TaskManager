import axios from 'axios';
import { API_URL } from '../config/ApiConfig';


export const getProjectModules = async (projectId) => {
  try {
    const response = await axios.get(`${API_URL}/modules/project/${projectId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createModule = async (moduleData) => {
  try {
    const response = await axios.post(`${API_URL}/modules`, moduleData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateModule = async (id, moduleData) => {
  try {
    const response = await axios.put(`${API_URL}/modules/${id}`, moduleData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteModule = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/modules/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}; 