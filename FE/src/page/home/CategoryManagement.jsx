import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, Trash2, BookOpen, Search, Filter, X, AlertCircle, Layers, ToggleLeft, ToggleRight } from "lucide-react";
import ConfirmationModal from "../../components/modal/ConfirmationModal";
import categoryService from "../../service/categoryService";
import { useAlerts } from "../../context/AlertContext";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [form, setForm] = useState({ id: null, name: "", description: "" });
  const { addAlert } = useAlerts();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getAllCategories();
        setCategories(res);
      } catch (error) {
        console.error("Lỗi khi tải danh mục:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSave = async () => {
    if (!form.name.trim()) {
      addAlert({
        type: "error",
        message: "Vui lòng nhập tên danh mục!",
      });
      return;
    }

    try {
      if (form.id) {
        // Cập nhật danh mục
        setCategories(categories.map((c) => (c.id === form.id ? { ...form } : c)));
        addAlert({
          type: "success",
          message: "Cập nhật danh mục thành công!",
        });
      } else {
        // Thêm mới danh mục
        const res = await categoryService.createCategory(form.name, form.description);
        setCategories((prev) => [...prev, res]);
        addAlert({
          type: "success",
          message: "Thêm danh mục mới thành công!",
        });
      }
    } catch (error) {
      console.error(error);
      addAlert({
        type: "error",
        message: "Lỗi khi lưu danh mục. Vui lòng thử lại!",
      });
    } finally {
      setShowForm(false);
      setForm({ id: null, name: "", description: "" });
    }
  };


  const handleEdit = (category) => {
    setForm(category);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
    setShowDeleteConfirm(null);
  };


  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setForm({ id: null, name: "", description: "" });
                setShowForm(true);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
            >
              <Plus size={18} /> Thêm danh mục
            </motion.button>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold">STT</th>
                  <th className="p-4 text-left text-sm font-semibold">Tên danh mục</th>
                  <th className="p-4 text-left text-sm font-semibold">Mô tả</th>
                  <th className="p-4 text-center text-sm font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-12 text-center text-gray-500">
                      <Layers className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="font-medium">Không tìm thấy danh mục nào</p>
                      <p className="text-sm mt-1">Thử điều chỉnh bộ lọc hoặc thêm danh mục mới</p>
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence>
                    {categories.map((cat, index) => (
                      <motion.tr
                        key={cat.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all"
                      >
                        <td className="p-4 text-gray-700 font-medium">{index + 1}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="bg-indigo-100 p-2 rounded-lg">
                              <BookOpen size={16} className="text-indigo-600" />
                            </div>
                            <span className="font-semibold text-gray-800">{cat.name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600 text-sm max-w-xs">{cat.description}</td>


                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <motion.button
                              disabled
                              onClick={() => handleEdit(cat)}
                              className="p-2 bg-amber-100 rounded-lg transition-colors"
                              title="Tính năng đang phát triển"
                            >
                              <Edit size={16} className="text-amber-300" />
                            </motion.button>
                            <motion.button
                              disabled
                              onClick={() => setShowDeleteConfirm(cat.id)}
                              className="p-2 bg-red-100 rounded-lg transition-colors"
                              title="Tính năng đang phát triển"
                            >
                              <Trash2 size={16} className="text-red-300" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>       
        <AnimatePresence>
          {showForm && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <Layers className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {form.id ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tên danh mục</label>
                    <input
                      type="text"
                      placeholder="VD: Khoa học, Văn học..."
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                    <textarea
                      placeholder="Mô tả về danh mục này..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                      rows="3"
                    ></textarea>
                  </div>

                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                  >
                    Hủy
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
                  >
                    {form.id ? "Lưu" : "Thêm"}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      
        {/* {showDeleteConfirm && <ConfirmationModal
          isOpen={!!showDeleteConfirm}
          message="xóa danh mục này"
          onClose={() => setShowDeleteConfirm(null)}
          onConfirm={() => handleDelete(showDeleteConfirm)}
          buttonName={'xóa'}
        />} */}
      </div>
    </div>
  );
}