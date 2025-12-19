import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, User, Calendar, ChevronDown, Check } from "lucide-react";
import { useEffect, useState } from "react";
import bookService from "../../service/bookService";
import userService from "../../service/userService";
import { useAlerts } from "../../context/AlertContext";

export default function BorrowForm({
  showForm,
  setShowForm,
  editingItem,
  formData,
  setFormData,
  handleSave,
}) {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { addAlert } = useAlerts();
  const [selectedUser, setSelectedUser] = useState({ id: "", fullName: "" });
  const [selectedBook, setSelectedBook] = useState([]);
  const isEdit = !!editingItem;

  // ✅ Fetch books & users khi tạo mới
  useEffect(() => {
    if (showForm && !isEdit) {
      (async () => {
        try {
          const [bookRes, userRes] = await Promise.all([
            bookService.getAllBooks(),
            userService.getAllUser(),
          ]);
          setBooks(bookRes.data);
          setUsers(userRes.data);
        } catch (error) {
          addAlert({
            type: "error",
            message: error?.response?.data || "Lỗi máy chủ",
          });
        }
      })();
    }
  }, [showForm, isEdit]);


  useEffect(() => {
    if (isEdit && editingItem) {
      setFormData({
        ...editingItem,
        listBooks: editingItem.listBooks.map((b) => ({
          ...b,
          originalStatus: b.status,
        })),
      });
    }
  }, [editingItem]);

  const handleSelect = (type, data) => {
    if (type === "user") {
      setOpenDropdown(null);
      setSelectedUser(data);
    } else if (type === "book") {
      setSelectedBook((prev) => {
        const exists = prev.some((b) => b.id === data.id);
        return exists ? prev.filter((b) => b.id !== data.id) : [...prev, data];
      });
    }
  };

  useEffect(() => {
    setFormData((f) => ({ ...f, bookIds: selectedBook.map((b) => b.id) }));
  }, [selectedBook]);


  const handleClose = () => {
    setShowForm(false);
    setSelectedUser({ id: "", fullName: "" });
    setSelectedBook([]);
    setOpenDropdown(null);
  };

  const handleSubmit = () => {
    if (isEdit) {
      handleSave({
        borrowId: formData.id,
        bookStatus: formData.listBooks.map((b) => ({
          bookId: b.bookId,
          status: b.status,
        })),
        isEdit: true,
      });
    } else {
      handleSave({
        userId: selectedUser.id,
        bookIds: selectedBook.map((b) => b.id),
        dueDate: formData.dueDate,
        isEdit: false,
      });
    }
  };

  const allBooksReturned =
    isEdit && editingItem.listBooks?.every((b) => b.status === "RETURNED");

  return (
    <AnimatePresence>
      {showForm && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 hover:bg-gray-100 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-100 p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">
                {isEdit ? "Cập nhật phiếu mượn" : "Thêm phiếu mượn mới"}
              </h3>
            </div>

            {allBooksReturned && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
                🔒 Tất cả sách đã được trả — không thể chỉnh sửa.
              </div>
            )}

            <div className="space-y-4">
              {isEdit && (
                <>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Mã phiếu mượn
                    </label>
                    <input
                      disabled
                      value={formData.code || ""}
                      className="w-full border border-gray-100 px-4 py-2.5 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Người tạo phiếu
                    </label>
                    <input
                      disabled
                      value={formData.lender || ""}
                      className="w-full border border-gray-100 px-4 py-2.5 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="space-y-4">
              <label className="block text-sm text-gray-700 mb-1">
                Người mượn
              </label>

              {isEdit ? (
                <input
                  disabled
                  value={formData.borrower || ""}
                  className="w-full border border-gray-100 px-4 py-2.5 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed"
                />
              ) : (
                <div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(openDropdown === "user" ? null : "user")
                      }
                      className="w-full border border-gray-200 px-4 py-2.5 rounded-xl flex justify-between items-center hover:border-emerald-400"
                    >
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span
                          className={
                            selectedUser?.fullName
                              ? "text-gray-800"
                              : "text-gray-400"
                          }
                        >
                          {selectedUser?.fullName || "-- Chọn người mượn --"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${openDropdown === "user" ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {openDropdown === "user" && (
                      <div className="absolute z-10 mt-2 w-full bg-white border rounded-xl shadow-lg max-h-60 overflow-y-auto">
                        {users.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => handleSelect("user", u)}
                            className="w-full px-4 py-2.5 text-left hover:bg-emerald-50 flex justify-between"
                          >
                            <span>{u.fullName}</span>
                            {selectedUser.id === u.id && (
                              <Check className="w-4 h-4 text-emerald-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ✅ Chọn sách */}
              {isEdit ? (
                <div className="space-y-2">
                  {formData.listBooks?.map((b) => (
                    <div
                      key={b.bookId}
                      className="flex justify-between items-center border border-gray-200 rounded-lg px-4 py-2.5"
                    >
                      <span>{b.name}</span>
                      <select
                        value={b.status}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            listBooks: formData.listBooks.map((x) =>
                              x.bookId === b.bookId
                                ? { ...x, status: e.target.value }
                                : x
                            ),
                          })
                        }
                        disabled={b.originalStatus === "RETURNED"}
                        className="border border-gray-200 rounded-lg text-sm px-2 py-1.5"
                      >
                        <option value="BORROWED">Đang mượn</option>
                        <option value="RETURNED">Đã trả</option>
                        <option value="OVERDUE">Quá hạn</option>
                        <option value="LOST">Mất</option>
                      </select>
                    </div>
                  ))}
                </div>
              ) : (
                /* phần thêm mới giữ nguyên */
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Sách</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(openDropdown === "book" ? null : "book")
                      }
                      className="w-full border border-gray-200 px-4 py-2.5 rounded-xl flex justify-between items-center hover:border-emerald-400"
                    >
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-gray-400" />
                        <span
                          className={
                            selectedBook.length
                              ? "text-gray-800"
                              : "text-gray-400"
                          }
                        >
                          {selectedBook.length
                            ? `${selectedBook.length} sách đã chọn`
                            : "-- Chọn sách --"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${openDropdown === "book" ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {openDropdown === "book" && (
                      <div className="absolute z-10 mt-2 w-full bg-white border rounded-xl shadow-lg max-h-60 overflow-y-auto">
                        {books.map((b) => {
                          const selected = selectedBook.some(
                            (x) => x.id === b.id
                          );
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => handleSelect("book", b)}
                              className="w-full px-4 py-2.5 text-left hover:bg-emerald-50 flex justify-between"
                            >
                              <span>{b.name}</span>
                              {selected && (
                                <Check className="w-4 h-4 text-emerald-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {selectedBook.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedBook.map((b) => (
                          <span
                            key={b.id}
                            className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm flex items-center gap-1"
                          >
                            {b.name}
                            <button
                              type="button"
                              onClick={() => handleRemoveBook(b.id)}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Ngày trả */}
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Hạn trả dự kiến
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    disabled={isEdit}
                    value={formData?.dueDate || ""}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, dueDate: e.target.value }))
                    }
                    className="w-full border px-4 py-2.5 pl-10 rounded-xl border-gray-200 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="mt-6 w-full py-3 rounded-xl font-medium bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg"
            >
              {isEdit ? "💾 Lưu thay đổi" : "➕ Thêm phiếu mượn"}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
