import axios from 'axios';

import { API_URL } from '../config/ApiConfig';

export const getModuleSprints = async (moduleId) => {
  try {
    const response = await axios.get(`${API_URL}/sprints/module/${moduleId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createSprint = async (sprintData) => {
  try {
    const response = await axios.post(`${API_URL}/sprints`, sprintData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateSprint = async (id, sprintData) => {
  try {
    const response = await axios.put(`${API_URL}/sprints/${id}`, sprintData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteSprint = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/sprints/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}; 