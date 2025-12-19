import axiosInstance from './axiosService';

const authService = {
    login: async (username, password) => {
        const response = await axiosInstance.post('/auth', { username, password });
        return response.data;
    },

    signup: async (username, password) => {
        const response = await axiosInstance.post('/auth/register', { username, password })
        return response.data;
    }

};

export default authService;
