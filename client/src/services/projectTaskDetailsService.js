import axios from 'axios';
import { API_URL } from '../config/ApiConfig';

export const getProjectDetailsById = async (projectId) => {
  try {
    const response = await axios.get(`${API_URL}/projectTaskDetails/project/${projectId}/details`);
    console.log(`Fetching: ${API_URL}/projectTaskDetails/project/${projectId}/details`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project details:', error);
    throw error.response?.data || { message: 'Something went wrong' };
  }
};

