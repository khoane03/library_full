import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Info, X, Calendar, ShoppingCart, Package, Tag, User, Zap,
  Search, Filter, SlidersHorizontal
} from "lucide-react";
import bookService from "../../service/bookService";
import { useAlerts } from "../../context/AlertContext";
import { useAuth } from "../../context/AuthContext";
import requestBorrowService from "../../service/requestBorrowService";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [showFilters, setShowFilters] = useState(false);
  const [isInCart, setIsInCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [borrowInfo, setBorrowInfo] = useState({
    reason: "",
    returnDate: "",
  });
  const [showBorrowForm, setShowBorrowForm] = useState(false);
  const { user } = useAuth();
  const { addAlert } = useAlerts();

  const handleAddToCart = () => {
    if (!user) return;

    const key = `cart_${user.id}`;
    const existingCart = JSON.parse(localStorage.getItem(key)) || [];

    const alreadyInCart = existingCart.some(item => item.id === selectedBook.id);
    if (alreadyInCart) return;

    const updatedCart = [...existingCart, selectedBook];
    localStorage.setItem(key, JSON.stringify(updatedCart));
    setIsInCart(true);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleBorrowNow = () => {
    setBorrowInfo({ reason: "", returnDate: "" });
    setShowBorrowForm(true);
  };

  const handleConfirmBorrow = async () => {
    const { reason, returnDate } = borrowInfo;

    if (!reason.trim()) {
      addAlert({ type: "error", message: "Vui lòng nhập lý do mượn!" });
      return;
    }
    if (!returnDate) {
      addAlert({ type: "error", message: "Vui lòng chọn ngày trả!" });
      return;
    }

    try {
      const payload = {
        reason,
        returnDate,
        bookIds: [selectedBook.id],
      };

      await requestBorrowService.createRequestBorrow(payload);

      addAlert({
        type: "success",
        message: `Đã gửi yêu cầu mượn sách "${selectedBook.name}"`,
      });

      setShowBorrowForm(false);
      setSelectedBook(null);
    } catch (error) {
      console.error(error);
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi hệ thống, vui lòng thử lại!",
      });
    }
  };


  useEffect(() => {
    if (selectedBook && user) {
      const key = `cart_${user.id}`;
      const existingCart = JSON.parse(localStorage.getItem(key)) || [];
      setIsInCart(existingCart.some(item => item.id === selectedBook.id));
    } else {
      setIsInCart(false);
    }
  }, [selectedBook, user]);

  useEffect(() => {
    const getAllBooks = async () => {
      try {
        const res = await bookService.getAllBooks({ page: 1, size: 10000 });
        setBooks(res.data || []);
      } catch (error) {
        addAlert({
          type: "error",
          message:
            error?.response?.data?.message ||
            error?.message ||
            "Lỗi hệ thống, vui lòng thử lại!",
        });
      } finally {
        setLoading(false);
      }
    };
    getAllBooks();
  }, []);

  const categories = ["Tất cả", ...new Set(books.map(b => b.category?.name || "Khác"))];

  const filteredBooks = books.filter(book => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      book.name.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search) ||
      (book.category?.name || "").toLowerCase().includes(search);
    const matchesCategory =
      selectedCategory === "Tất cả" ||
      (book.category?.name || "") === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Hàm tạo màu ngẫu nhiên nhưng nhất quán cho mỗi category
  const getCategoryBgColor = (category) => {
    if (!category) return "bg-gray-100 text-gray-700 border-gray-200";

    const colorPalettes = [
      "bg-rose-100 text-rose-700 border-rose-200",
      "bg-pink-100 text-pink-700 border-pink-200",
      "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
      "bg-purple-100 text-purple-700 border-purple-200",
      "bg-violet-100 text-violet-700 border-violet-200",
      "bg-indigo-100 text-indigo-700 border-indigo-200",
      "bg-blue-100 text-blue-700 border-blue-200",
      "bg-sky-100 text-sky-700 border-sky-200",
      "bg-cyan-100 text-cyan-700 border-cyan-200",
      "bg-teal-100 text-teal-700 border-teal-200",
      "bg-emerald-100 text-emerald-700 border-emerald-200",
      "bg-green-100 text-green-700 border-green-200",
      "bg-lime-100 text-lime-700 border-lime-200",
      "bg-yellow-100 text-yellow-700 border-yellow-200",
      "bg-amber-100 text-amber-700 border-amber-200",
      "bg-orange-100 text-orange-700 border-orange-200",
    ];

    // Tạo hash từ tên category để luôn có cùng màu
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
      hash = category.charCodeAt(i) + ((hash << 5) - hash);
    }

    const index = Math.abs(hash) % colorPalettes.length;
    return colorPalettes[index];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-500">
        Đang tải dữ liệu...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-6 bg-white rounded-2xl shadow-lg border border-gray-100 p-4"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Tìm kiếm sách, tác giả..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border-2 border-transparent focus:border-[#70c2b4] focus:bg-white focus:ring-4 focus:ring-[#70c2b4]/20 outline-none transition-all text-gray-700"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${showFilters
                ? "bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white shadow-lg"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              <SlidersHorizontal size={20} />
              Bộ lọc
            </button>
          </div>

          {/* Filter Categories */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Filter size={16} />
                    Lọc theo thể loại
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === category
                          ? "bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Danh sách sách */}
      <div className="max-w-7xl mx-auto">
        {filteredBooks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-3xl shadow-lg"
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen size={40} className="text-gray-300" />
            </div>
            <p className="text-gray-500 text-lg font-medium">Không tìm thấy sách nào phù hợp</p>
            <p className="text-gray-400 text-sm mt-2">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#70c2b4]/50 relative"
              >
                <div className="mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${getCategoryBgColor(
                      book.category?.name
                    )}`}
                  >
                    <Tag size={12} />
                    {book.category?.name || "Khác"}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#0d5777] transition-colors line-clamp-2 min-h-[3.5rem]">
                    {book.name}
                  </h3>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <User size={14} className="text-[#70c2b4]" />
                    <span>{book.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar size={14} className="text-[#70c2b4]" />
                    <span>{book.publicationYear}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Package size={14} className="text-[#70c2b4]" />
                    <span
                      className={
                        book.quantityAvailable > 5
                          ? "text-green-600 font-semibold"
                          : book.quantityAvailable > 0
                            ? "text-orange-600 font-semibold"
                            : "text-red-600 font-semibold"
                      }
                    >
                      Còn {book.quantityAvailable} quyển
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 font-medium shadow-md hover:shadow-lg transition-all text-sm"
                  onClick={() => setSelectedBook(book)}
                >
                  <Info size={16} /> Chi tiết
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modal chi tiết */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl p-8 w-[95%] max-w-2xl shadow-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-500 rounded-full flex items-center justify-center transition-all z-10"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="mb-6">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border mb-4 ${getCategoryBgColor(
                    selectedBook.category?.name
                  )}`}
                >
                  <Tag size={16} />
                  {selectedBook.category?.name || "Khác"}
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-3">
                  {selectedBook.name}
                </h3>
              </div>

              {/* Description */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-2xl p-4 mb-6">
                <p className="text-gray-700 italic leading-relaxed">
                  "{selectedBook.description}"
                </p>
              </div>

              {/* Book Information Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <User size={16} />
                    <span className="text-sm font-medium">Tác giả</span>
                  </div>
                  <p className="text-gray-800 font-semibold">
                    {selectedBook.author || "Đang cập nhật"}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <Calendar size={16} />
                    <span className="text-sm font-medium">Năm xuất bản</span>
                  </div>
                  <p className="text-gray-800 font-semibold">
                    {selectedBook.publicationYear || "N/A"}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <Package size={16} />
                    <span className="text-sm font-medium">Số lượng</span>
                  </div>
                  <p className="text-gray-800 font-semibold">
                    {selectedBook.quantityTotal || 0} quyển
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <BookOpen size={16} />
                    <span className="text-sm font-medium">Còn lại</span>
                  </div>
                  <p className={`font-semibold ${(selectedBook.quantityAvailable || 0) > 0 ? "text-emerald-600" : "text-red-600"
                    }`}>
                    {(selectedBook.quantityAvailable || 0) > 0
                      ? `${selectedBook.quantityAvailable} quyển`
                      : "Hết sách"}
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              {selectedBook.code && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                  <div className="flex items-start gap-2">
                    <Info size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-amber-800 mb-1">Mã sách</p>
                      <p className="text-amber-700 font-mono text-sm">{selectedBook.code}</p>
                    </div>
                  </div>
                </div>
              )}

              {user?.account?.roles.some(role => role.name === "ROLE_USER") &&
                (<>
                  {/* Status Badge */}
                  <div className="mb-6">
                    {(selectedBook.quantityAvailable || 0) > 0 ? (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        <span className="text-emerald-700 font-medium text-sm">
                          Sẵn sàng cho mượn
                        </span>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-red-700 font-medium text-sm">
                          Tạm thời hết sách
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: isInCart ? 1 : 1.02 }}
                      whileTap={{ scale: isInCart ? 1 : 0.98 }}
                      onClick={!isInCart ? handleAddToCart : undefined}
                      disabled={isInCart || (selectedBook.quantityAvailable || 0) === 0}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${isInCart
                        ? "bg-gray-100 border-2 border-gray-300 text-gray-400 cursor-not-allowed"
                        : (selectedBook.quantityAvailable || 0) > 0
                          ? "bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                          : "bg-gray-100 border-2 border-gray-300 text-gray-400 cursor-not-allowed"
                        }`}
                    >
                      <ShoppingCart size={20} />
                      {isInCart ? "Đã có trong giỏ" : "Thêm vào giỏ"}
                    </motion.button>


                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBorrowNow}
                      disabled={(selectedBook.quantityAvailable || 0) === 0}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${(selectedBook.quantityAvailable || 0) > 0
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                    >
                      <Zap size={20} />
                      Mượn ngay
                    </motion.button>
                  </div>
                  {/* Note */}
                  {(selectedBook.quantityAvailable || 0) === 0 && (
                    <p className="text-center text-gray-500 text-sm mt-4">
                      Sách tạm thời không khả dụng. Vui lòng thử lại sau!
                    </p>
                  )}
                </>)}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal nhập lý do và ngày trả */}
      <AnimatePresence>
        {showBorrowForm && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-[999] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowBorrowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowBorrowForm(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
              >
                <X size={20} />
              </button>

              <h3 className="text-xl font-bold text-[#0d5777] mb-4 text-center">
                📘 Mượn sách ngay
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lý do mượn
                  </label>
                  <textarea
                    rows={3}
                    value={borrowInfo.reason}
                    onChange={(e) =>
                      setBorrowInfo({ ...borrowInfo, reason: e.target.value })
                    }
                    placeholder="Nhập lý do mượn sách..."
                    className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-[#70c2b4] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ngày trả dự kiến
                  </label>
                  <input
                    type="date"
                    value={borrowInfo.returnDate}
                    onChange={(e) =>
                      setBorrowInfo({ ...borrowInfo, returnDate: e.target.value })
                    }
                    className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-[#70c2b4] outline-none"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleConfirmBorrow}
                className="mt-6 w-full bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white py-2.5 rounded-xl font-semibold"
              >
                ✅ Xác nhận mượn
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default BookList;