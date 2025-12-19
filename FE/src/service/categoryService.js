import axiosInstance from "./axiosService";

const categoryService = {
    getAllCategories: async () => {
        const response = await axiosInstance.get("/category");
        return response.data;
    },
    createCategory: async (name, description) => {
        const response = await axiosInstance.post("/category", { name, description });
        return response.data;
    }
};

export default categoryService;
