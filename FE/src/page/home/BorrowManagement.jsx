import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  User,
  Calendar,
  CheckCircle,
  XCircle,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Clock,
  AlertTriangle,
} from "lucide-react";
import borrowService from "../../service/borrowService";
import BorrowForm from "../../components/modal/BorrowForm";
import { useAlerts } from "../../context/AlertContext";
import Pagination from "../../components/pagination/Pagination";
import { s, u } from "framer-motion/client";

export default function BorrowManagement() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [borrowData, setBorrowData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { addAlert } = useAlerts();
  const [formData, setFormData] = useState("");

  const openAddForm = () => {
    setEditingItem(null);
    setFormData(null);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowForm(true);
  };

  const handleUpdate = async (updatedItem) => {
    try {
      const res = await borrowService.updateStatus(updatedItem.borrowId, {bookStatus: updatedItem.bookStatus });
      addAlert({
        type: "success",
        message:
          "Cập nhật phiếu mượn thành công!",
      });
      setBorrowData((prev) =>
        prev.map((item) =>
          item.id === res.data.id ? { ...item, ...res.data } : item
        )
      );
      setShowForm(false);
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi hệ thống, vui lòng thử lại!",
      });
    }
  };

  const handleAdd = async (newItem) => {
    try {
      const { data } = await borrowService.createBorrow({
        userId: newItem.userId, dueDate: newItem.dueDate, bookIds: newItem.bookIds
      });
      addAlert({
        type: "success",
        message:
          "Thêm phiếu mượn thành công!",
      });
      setBorrowData((prev) => [data, ...prev]);
      setShowForm(false);
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi hệ thống, vui lòng thử lại!",
      });
    }
  };


  const handleSave = async (data) => {
    console.log(data)

    if (data?.isEdit) {
      await handleUpdate(data);
    } else {
      await handleAdd(data);

    };
  };
  const handlePageChange = (page) => {
    setCurrentPage(page);
  }

  const statusMap = {
    BORROWED: { label: "Đang mượn", color: "bg-amber-100 text-amber-700", Icon: Clock },
    RETURNED: { label: "Đã trả", color: "bg-emerald-100 text-emerald-700", Icon: CheckCircle },
    OVERDUE: { label: "Quá hạn", color: "bg-rose-100 text-rose-700", Icon: AlertTriangle },
    LOST: { label: "Mất sách", color: "bg-gray-200 text-gray-700", Icon: XCircle },
  };

  useEffect(() => {
    const fetchBorrow = async () => {
      try {
        const params = { page: currentPage, size: 5 };
        const response = await borrowService.getAllBorrow(params);

        setBorrowData(response.data || []);
        setTotalPages(response.totalPages || 1);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu mượn:", error);
      }
    };

    fetchBorrow();
  }, [currentPage, filterStatus]);


  const filteredData = borrowData.filter((item) => {
    const searchLower = search.toLowerCase();

    const matchSearch =
      item.code?.toLowerCase().includes(searchLower) ||
      item.borrower?.toLowerCase().includes(searchLower) ||
      item.lender?.toLowerCase().includes(searchLower) ||
      item.listBooks?.some((book) =>
        book.name?.toLowerCase().includes(searchLower)
      );

    const matchStatus =
      filterStatus === "Tất cả" ||
      item.listBooks?.some(
        (book) => statusMap[book.status]?.label === filterStatus
      );

    return matchSearch && matchStatus;
  });

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        {/* Bộ lọc */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm theo mã thẻ, sách, người mượn..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm appearance-none cursor-pointer"
                >
                  <option>Tất cả</option>
                  <option>Đang mượn</option>
                  <option>Đã trả</option>
                  <option>Quá hạn</option>
                  <option>Mất sách</option>
                </select>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={openAddForm}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
            >
              <Plus size={18} /> Thêm mượn mới
            </motion.button>
          </div>
        </motion.div>

        {/* Bảng */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold">Mã thẻ</th>
                  <th className="p-4 text-left text-sm font-semibold">Tên sách</th>
                  <th className="p-4 text-center text-sm font-semibold">Trạng thái</th>
                  <th className="p-4 text-left text-sm font-semibold">Người mượn</th>
                  <th className="p-4 text-left text-sm font-semibold">Người tạo</th>
                  <th className="p-4 text-left text-sm font-semibold">Ngày mượn</th>
                  <th className="p-4 text-left text-sm font-semibold">Hạn trả</th>
                  <th className="p-4 text-center text-sm font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-12 text-center text-gray-500">
                      <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="font-medium">Không tìm thấy giao dịch nào</p>
                      <p className="text-sm mt-1">
                        Thử thay đổi bộ lọc hoặc thêm giao dịch mới
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all"
                    >
                      <td className="p-4">
                        <span className="font-mono text-sm bg-gray-100 px-3 py-1 rounded-lg font-semibold">
                          {item.code}
                        </span>
                      </td>

                      <td className="p-4">
                        {item.listBooks.map((book) => (
                          <div
                            key={book.bookId}
                            className="flex items-center gap-2 mb-1"
                          >
                            <BookOpen className="w-4 h-4 text-emerald-600" />
                            <span className="font-medium text-gray-800">
                              {book.name}
                            </span>
                          </div>
                        ))}
                      </td>

                      <td className="p-4 text-center">
                        {item.listBooks.map((b) => {
                          const s =
                            statusMap[b.status] || {
                              label: "Không xác định",
                              color: "bg-gray-100 text-gray-500",
                              Icon: Clock,
                            };
                          return (
                            <div key={b.bookId} className="mb-1 flex justify-center">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${s.color}`}
                              >
                                <s.Icon size={14} /> {s.label}
                              </span>
                            </div>
                          );
                        })}
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-teal-600" />
                          <span className="text-gray-700">{item.borrower}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-teal-600" />
                          <span className="text-gray-700">{item.lender}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-700 text-sm flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {item.borrowDate}
                      </td>
                      <td className="p-4 text-gray-700 text-sm">{item.dueDate}</td>

                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => openEditForm(item)}
                            className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit size={16} className="text-blue-700" />
                          </motion.button>

                          <motion.button
                            disabled
                            className="p-2 bg-red-100 rounded-lg transition-colors"
                            title="Tính năng xóa đang phát triển"
                          >
                            <Trash2 size={16} className="text-red-200" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="py-4">
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          </div>
        </motion.div>

        {/* Modal Form */}
        <BorrowForm
          showForm={showForm}
          setShowForm={setShowForm}
          editingItem={editingItem}
          formData={formData}
          setFormData={setFormData}
          handleSave={handleSave}
        />
      </div>
    </div>
  );
}
