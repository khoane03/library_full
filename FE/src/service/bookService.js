import axiosInstance from "./axiosService";

const bookService = {
  getAllBooks: async (params) => {
    const response = await axiosInstance.get("/book", { params });
    return response;
  },

  getBookById: async (id) => {
    const response = await axiosInstance.get(`/book/${id}`);
    return response.data;
  },

  createBook: async (bookData) => {
    const response = await axiosInstance.post("/book", bookData);
    return response.data;
  },

  updateBook: async (id, bookData) => {
    const response = await axiosInstance.put(`/book/${id}`, bookData);
    return response;
  },

  deleteBook: async (id) => {
    const response = await axiosInstance.delete(`/book/${id}`);
    return response.data;
  },
};

export default bookService;
