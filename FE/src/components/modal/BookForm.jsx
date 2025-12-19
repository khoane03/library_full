import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, User, Building, Calendar, Package, FileText, Tag } from "lucide-react";
import { useAlerts } from "../../context/AlertContext";

export default function BookForm({
    showForm,
    setShowForm,
    editingBook,
    formBook,
    setFormBook,
    handleSubmit,
    categories,
}) {
    const { addAlert } = useAlerts();

    const fields = [
        { key: "code", label: "Mã sách", icon: Tag },
        { key: "name", label: "Tên sách", icon: BookOpen },
        { key: "author", label: "Tác giả", icon: User },
        { key: "publish", label: "Nhà xuất bản", icon: Building },
        { key: "publicationYear", label: "Năm xuất bản", icon: Calendar },
        { key: "quantityTotal", label: "Tổng số lượng", icon: Package },
        { key: "quantityAvailable", label: "Số lượng còn lại", icon: Package },
        { key: "description", label: "Mô tả", type: "textarea", icon: FileText },
    ];

    const validateForm = () => {
        for (const field of fields) {
            if (!formBook[field.key] || formBook[field.key].trim() === "") {
                addAlert({ type: "warning", message: `Vui lòng nhập ${field.label.toLowerCase()}` });
                return false;
            }
        }
        if (!formBook.categoryId) {
            addAlert({ type: "warning", message: "Vui lòng chọn thể loại" });
            return false;
        }
        return true;
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (editingBook) {
            handleSubmit(e);
            return;
        }
        else {
            if (!validateForm()) return;
        }

        handleSubmit(e);
    };

    return (
        <AnimatePresence>
            {showForm && (
                <motion.div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-1000 p-2"
                    onClick={() => setShowForm(false)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white/90 rounded-2xl shadow-xl w-full max-w-2xl max-h-[85%] p-5 relative overflow-y-scroll scroll-smooth border border-blue-100"
                        onClick={(e) => e.stopPropagation()}
                        initial={{ scale: 0.9, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 10 }}
                        transition={{ duration: 0.25 }}
                    >
                        <motion.button
                            onClick={() => setShowForm(false)}
                            className="absolute top-2 right-2 p-1 hover:bg-red-50 rounded-full transition-all group"
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X className="w-4 h-4 text-gray-600 group-hover:text-red-500 transition-colors" />
                        </motion.button>

                        <motion.div
                            className="text-center mb-4"
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                        >
                            <div className="inline-block p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-2 shadow-md">
                                <BookOpen className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                {editingBook ? "Chỉnh sửa sách" : "Thêm sách mới"}
                            </h2>
                            <p className="text-gray-500 text-sm">
                                {editingBook ? "Cập nhật thông tin sách" : "Thêm sách vào thư viện"}
                            </p>
                        </motion.div>

                        <form
                            onSubmit={handleFormSubmit}
                            className="grid grid-cols-1 md:grid-cols-2 gap-3"
                        >
                            {fields.map((field, index) => {
                                const Icon = field.icon;
                                return (
                                    <motion.div
                                        key={field.key}
                                        className={field.type === "textarea" ? "md:col-span-2" : ""}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <label className=" text-gray-700 mb-1 font-medium text-sm flex items-center gap-1.5">
                                            <Icon className="w-3.5 h-3.5 text-blue-500" />
                                            {field.label}
                                        </label>
                                        {field.type === "textarea" ? (
                                            <textarea
                                                value={formBook[field.key] || ""}
                                                onChange={(e) =>
                                                    setFormBook({ ...formBook, [field.key]: e.target.value })
                                                }
                                                className="w-full border border-blue-100 bg-white/70 px-3 py-2 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 min-h-[80px] resize-none transition-all"
                                                placeholder={`Nhập ${field.label.toLowerCase()}...`}
                                            />
                                        ) : (
                                            <input
                                                type="text"
                                                value={formBook[field.key] || ""}
                                                onChange={(e) =>
                                                    setFormBook({ ...formBook, [field.key]: e.target.value })
                                                }
                                                className="w-full border border-blue-100 bg-white/70 px-3 py-2 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                                placeholder={`Nhập ${field.label.toLowerCase()}...`}
                                            />
                                        )}
                                    </motion.div>
                                );
                            })}

                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-1 font-medium text-sm flex items-center gap-1.5">
                                    <Tag className="w-3.5 h-3.5 text-blue-500" />
                                    Thể loại
                                </label>
                                <select
                                    value={formBook.categoryId || ""}
                                    onChange={(e) =>
                                        setFormBook({ ...formBook, categoryId: e.target.value })
                                    }
                                    className="w-full border border-blue-100 bg-white/70 px-3 py-2 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer"
                                >
                                    <option value="">-- Chọn thể loại --</option>
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2 flex justify-center mt-4">
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-6 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl shadow-md font-medium text-sm flex items-center gap-1.5"
                                >
                                    {editingBook ? (
                                        <>
                                            <motion.span
                                                animate={{ rotate: [0, 360] }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            >
                                                💾
                                            </motion.span>
                                            Lưu thay đổi
                                        </>
                                    ) : (
                                        <>
                                            <motion.span
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ duration: 1, repeat: Infinity }}
                                            >
                                                ✨
                                            </motion.span>
                                            Thêm sách
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
