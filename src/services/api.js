import axios from 'axios';

const BASE_URL = 'https://ai-resume-builder-backend-95wg.onrender.com/api/resume';

export const generateResume = async (data) => {
    const response = await axios.post(`${BASE_URL}/generate`, data);
    return response.data;
};