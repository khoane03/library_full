import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Book, Search, Edit, Trash2 } from "lucide-react";
import bookService from "../../service/bookService";
import categoryService from "../../service/categoryService";
import BookForm from "../../components/modal/BookForm";
import { useAlerts } from "../../context/AlertContext";
import Pagination from "../../components/pagination/Pagination";

export default function BooksManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [filters, setFilters] = useState({ code: "", name: "", author: "", category: "" });
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const { addAlert } = useAlerts();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(5);

  const [formBook, setFormBook] = useState({
    code: "",
    name: "",
    author: "",
    categoryId: "",
    publicationYear: "",
    publish: "",
    quantityTotal: 0,
    quantityAvailable: 0,
    description: "",
  });

  // ✅ useCallback để tránh re-create function
  const getBooks = useCallback(async (page = 1) => {
    try {
      const params = { page, size: pageSize };
      const res = await bookService.getAllBooks(params);
      setBooks(res.data || []);
      setTotalPages(res.totalPages || 1);
      setCurrentPage(res.pageIndex || page);
    } catch (error) {
      console.error("Lỗi khi tải danh sách sách:", error);
    }
  }, [pageSize]);

  const getAllCategories = useCallback(async () => {
    try {
      const res = await categoryService.getAllCategories();
      setCategories(res || []);
    } catch (error) {
      console.error("Lỗi khi tải danh mục:", error);
    }
  }, []);

  // ✅ Tách riêng useEffect để tránh gọi lại getAllCategories không cần thiết
  useEffect(() => {
    getBooks(currentPage);
  }, [currentPage, getBooks]);

  useEffect(() => {
    getAllCategories();
  }, [getAllCategories]);

  // ✅ useMemo để cache kết quả lọc, chỉ tính lại khi cần thiết
  const filteredBooks = useMemo(() => {
    return books.filter(
      (b) =>
        b.code?.toLowerCase().includes(filters.code.toLowerCase()) &&
        b.name?.toLowerCase().includes(filters.name.toLowerCase()) &&
        b.author?.toLowerCase().includes(filters.author.toLowerCase()) &&
        (b.category?.name || "").toLowerCase().includes(filters.category.toLowerCase())
    );
  }, [books, filters]);

  // ✅ useCallback để tránh re-create handlers
  const openAddForm = useCallback(() => {
    setEditingBook(null);
    setFormBook({
      code: "",
      name: "",
      author: "",
      categoryId: "",
      publicationYear: "",
      publish: "",
      quantityTotal: 0,
      quantityAvailable: 0,
      description: "",
    });
    setShowForm(true);
  }, []);

  const openEditForm = useCallback((book) => {
    setEditingBook(book);
    setFormBook({
      code: book.code,
      name: book.name,
      author: book.author,
      categoryId: book.category?.id || "",
      publicationYear: book.publicationYear,
      publish: book.publish,
      quantityTotal: book.quantityTotal,
      quantityAvailable: book.quantityAvailable,
      description: book.description,
    });
    setShowForm(true);
  }, []);

  const handleUpdateFormField = async (data) => {
    try {
      await bookService.updateBook(editingBook.id, data);
      addAlert({
        type: "success",
        message: "Cập nhật sách thành công!",
      });
      setShowForm(false);
      getBooks(currentPage);
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi hệ thống, vui lòng thử lại!",
      });
    }
  };
  const handleAddFormField = async (formBook) => {
    try {
      await bookService.createBook(formBook);
      addAlert({
        type: "success",
        message: "Thêm sách thành công!",
      });
      setShowForm(false);
      getBooks(currentPage);
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi hệ thống, vui lòng thử lại!",
      });
    }
  };


  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    console.log("formBook", formBook);
    console.log(editingBook);
    if (!!editingBook) {
      handleUpdateFormField(formBook);
    } else {
      handleAddFormField(formBook);
    }
  }, [formBook, editingBook, addAlert, getBooks, currentPage]);

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">


        {/* Thanh thao tác */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 w-full max-w-md">
            <input
              type="text"
              placeholder="Tìm kiếm sách theo tên, mã hoặc tác giả..."
              className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            // onKeyDown={(e) => {
            //   if (e.key === "Enter") handleSearch();
            // }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              // onClick={handleSearch}
              className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl shadow hover:bg-indigo-700 transition-all"
            >
              <Search size={18} />
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openAddForm}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
          >
            <Plus size={18} /> Thêm sách mới
          </motion.button>
        </div>


        {/* Bảng dữ liệu */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold">Mã</th>
                  <th className="p-4 text-left text-sm font-semibold">Tên sách</th>
                  <th className="p-4 text-left text-sm font-semibold">Tác giả</th>
                  <th className="p-4 text-left text-sm font-semibold">Thể loại</th>
                  <th className="p-4 text-center text-sm font-semibold">NXB</th>
                  <th className="p-4 text-center text-sm font-semibold">Năm XB</th>
                  <th className="p-4 text-center text-sm font-semibold">Tổng</th>
                  <th className="p-4 text-center text-sm font-semibold">Còn</th>
                  <th className="p-4 text-center text-sm font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="p-12 text-center text-gray-500">
                      <Book className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="font-medium">Không tìm thấy sách nào</p>
                    </td>
                  </tr>
                ) : (
                  filteredBooks.map((book, index) => (
                    <motion.tr
                      key={book.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-indigo-50 transition-all"
                    >
                      <td className="p-4">{book.code}</td>
                      <td className="p-4 font-semibold text-gray-800">{book.name}</td>
                      <td className="p-4 text-gray-700">{book.author}</td>
                      <td className="p-4">
                        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">
                          {book.category?.name || "—"}
                        </span>
                      </td>
                      <td className="p-4 text-center">{book.publish}</td>
                      <td className="p-4 text-center">{book.publicationYear}</td>
                      <td className="p-4 text-center font-medium text-gray-700">{book.quantityTotal}</td>
                      <td className="p-4 text-center font-medium text-green-600">
                        {book.quantityAvailable}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => openEditForm(book)}
                            className="p-2 bg-amber-100 hover:bg-amber-200 rounded-lg"
                          >
                            <Edit size={16} className="text-amber-700" />
                          </button>
                          <button

                            className="p-2 bg-red-100 hover:bg-red-200 rounded-lg"
                          >
                            <Trash2 size={16} className="text-red-700" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Phân trang */}
          <div className="py-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                if (page !== currentPage) getBooks(page);
              }}
            />
          </div>
        </motion.div>

        <BookForm
          showForm={showForm}
          setShowForm={setShowForm}
          editingBook={editingBook}
          formBook={formBook}
          setFormBook={setFormBook}
          handleSubmit={handleSubmit}
          categories={categories}
        />
      </div>
    </div>
  );
}
