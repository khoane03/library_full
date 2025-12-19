import axiosInstance from "./axiosService";

const userService = {
    getUserLogin: async () => {
        const response = await axiosInstance.get('/user');
        return response.data;
    },
    createUser: async (data) => {
        const response = await axiosInstance.post('/user', data);
        return response.data;
    },
    getAllUser: async (params) => {
        const response = await axiosInstance.get('/user/all', { params });
        return response;
    },
    toggleStatus: async (id) => {
        const response = await axiosInstance.post(`/account/change-status/${id}`);
        return response.data;
    }
}

export default userService;