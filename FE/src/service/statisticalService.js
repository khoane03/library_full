import axiosInstance from "./axiosService";

const statisticalService = {
    getStatisticalData: async () => {
        const response = await axiosInstance.get("/statistical");
        return response;
    }
}

export default statisticalService;