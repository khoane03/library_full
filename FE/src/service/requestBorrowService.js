import axiosInstance from "./axiosService";

const requestBorrowService = {
    createRequestBorrow: async (data) => {
        const response = await axiosInstance.post("/request-borrow", data);
        return response;
    },
    getAllRequestBorrow: async (params) => {
        const response = await axiosInstance.get("/request-borrow", { params });
        return response;
    },
    getRequestByUserIds: async (userId, params) => {
        const response = await axiosInstance.get(`/request-borrow/${userId}`, { params });
        return response;
    },
    processRequest: async (data) => {
        const response = await axiosInstance.put("/request-borrow", data);
        return response;
    }
}

export default requestBorrowService;