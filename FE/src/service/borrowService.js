import axiosInstance from "./axiosService";

const borrowService = {
    getAllBorrow: async (params) => {
        const response = await axiosInstance.get("/borrow", { params });
        return response;
    },
    getAllByUserId: async (params, id) => {
        const response = await axiosInstance.get(`/borrow/${id}`, { params });
        return response;
    },
    createBorrow: async (data) => {
        const response = await axiosInstance.post('/borrow', data);
        return response;
    },
    updateStatus: async (borrowId, bookStatus) => {
        console.log("bookStatus", bookStatus, borrowId);
        
        const response = await axiosInstance.put(`/borrow/${borrowId}`, bookStatus);
        return response;
    }
}
export default borrowService;