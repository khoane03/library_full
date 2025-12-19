import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  User,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  AlertCircle,
  Eye,
  X,
  Check,
  FileText,
  Copy,
} from "lucide-react";
import requestBorrowService from "../../service/requestBorrowService";
import { useAlerts } from "../../context/AlertContext";
import ConfirmationModal from "../../components/modal/ConfirmationModal";
import Pagination from "../../components/pagination/Pagination";

export default function BorrowRequestsManagement() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [confirmApproved, setConfirmApproved] = useState(null);
  const [requests, setRequests] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { addAlert } = useAlerts();

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const statusMap = {
    PENDING: "Chờ duyệt",
    APPROVED: "Đã duyệt",
    REJECTED: "Từ chối",
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return { bg: "bg-amber-100", text: "text-amber-700", label: "Chờ duyệt", icon: Clock };
      case "APPROVED":
        return { bg: "bg-green-100", text: "text-green-700", label: "Đã duyệt", icon: CheckCircle };
      case "REJECTED":
        return { bg: "bg-red-100", text: "text-red-700", label: "Từ chối", icon: XCircle };
      default:
        return { bg: "bg-gray-100", text: "text-gray-700", label: "Không xác định", icon: Clock };
    }
  };

  useEffect(() => {
    const fetchRequestBorrow = async () => {
      try {
        const params = {
          page: currentPage,
          size: 5,
        };
        const res = await requestBorrowService.getAllRequestBorrow(params);

        setRequests(res.data?.content || res.data || []);
        setTotalPages(res.data?.totalPages || res.totalPages || 1);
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
    fetchRequestBorrow();
  }, [currentPage, search, filterStatus]); 

  const handleApprove = async (id) => {
    try {
      await requestBorrowService.processRequest({ reqId: id, status: "APPROVED" });
      addAlert({ type: "success", message: "Duyệt yêu cầu thành công!" });
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "APPROVED" } : r))
      );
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

  const handleReject = async () => {
    if (showRejectModal && rejectReason.trim()) {
      try {
        await requestBorrowService.processRequest({
          reqId: showRejectModal,
          status: "REJECTED",
          rejectReason,
        });
        addAlert({ type: "success", message: "Từ chối yêu cầu thành công!" });
        setRequests((prev) =>
          prev.map((r) =>
            r.id === showRejectModal
              ? { ...r, status: "REJECTED", rejectReason }
              : r
          )
        );
        setShowRejectModal(null);
        setRejectReason("");
      } catch (error) {
        addAlert({
          type: "error",
          message:
            error?.response?.data?.message ||
            error?.message ||
            "Lỗi hệ thống, vui lòng thử lại!",
        });
      }
    }
  };

  const maskId = (id) => {
    if (!id) return "";
    const visibleChars = 8;
    return "ID: " + id.slice(0, visibleChars) + "...";
  };

  const handleCopyId = (e, id) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        {/* Tìm kiếm + Lọc */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-md p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm theo mã yêu cầu, người dùng, sách..."
                value={search}
                onChange={(e) => {
                  setCurrentPage(1);
                  setSearch(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white text-sm"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => {
                  setCurrentPage(1);
                  setFilterStatus(e.target.value);
                }}
                className="pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 text-sm cursor-pointer min-w-[160px]"
              >
                <option>Tất cả</option>
                <option>Chờ duyệt</option>
                <option>Đã duyệt</option>
                <option>Từ chối</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Bảng danh sách */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold">Mã YC</th>
                  <th className="p-4 text-left text-sm font-semibold">Người yêu cầu</th>
                  <th className="p-4 text-left text-sm font-semibold">Sách yêu cầu</th>
                  <th className="p-4 text-left text-sm font-semibold">Ngày yêu cầu</th>
                  <th className="p-4 text-left text-sm font-semibold">Hạn trả dự kiến</th>
                  <th className="p-4 text-center text-sm font-semibold">Trạng thái</th>
                  <th className="p-4 text-center text-sm font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-12 text-center text-gray-500">
                      <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="font-medium">Không tìm thấy yêu cầu nào</p>
                    </td>
                  </tr>
                ) : (
                  requests.map((item, i) => {
                    const s = getStatusColor(item.status);
                    const Icon = s.icon;
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 transition-all"
                      >
                        <td className="p-4 font-mono text-sm text-purple-700 font-semibold">
                          {item.code}
                        </td>
                        <td className="p-4">
                          <div className="flex items-start gap-2">
                            <User className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-800 truncate">
                                {item.borrower?.fullName}
                              </p>
                              <button
                                onClick={(e) => handleCopyId(e, item.borrower?.id)}
                                className="flex items-center gap-1 text-xs text-gray-500 hover:text-purple-600 transition-colors group mt-1"
                                title={item.borrower?.id}
                              >
                                <span className="font-mono group-hover:opacity-60">{maskId(item.borrower?.id)}</span>
                                {copiedId === item.borrower?.id ? (
                                  <Check className="w-3 h-3 text-green-600" />
                                ) : (
                                  <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          {item.listBooks.map((b) => (
                            <div key={b.bookId} className="flex items-center gap-2 mb-1">
                              <BookOpen className="w-4 h-4 text-emerald-600" />
                              <span className="font-medium text-gray-800">{b.name}</span>
                            </div>
                          ))}
                        </td>
                        <td className="p-4 text-sm text-gray-700">{item.requestDate}</td>
                        <td className="p-4 text-sm text-gray-700">{item.returnDate}</td>
                        <td className="p-4 text-center">
                          <span className={`px-3 py-1 ${s.bg} ${s.text} rounded-full text-xs font-semibold inline-flex items-center gap-1`}>
                            <Icon size={14} /> {s.label}
                          </span>
                        </td>
                        <td className="p-4 text-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedRequest(item)}
                            className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg"
                            title="Xem chi tiết"
                          >
                            <Eye size={16} className="text-blue-700" />
                          </motion.button>
                          {item.status === "PENDING" && (
                            <>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setConfirmApproved(item)}
                                className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-lg"
                              >
                                <CheckCircle size={16} className="text-emerald-700" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => {
                                  setShowRejectModal(item.id);
                                  setRejectReason("");
                                }}
                                className="p-2 bg-red-100 hover:bg-red-200 rounded-lg"
                              >
                                <XCircle size={16} className="text-red-700" />
                              </motion.button>
                            </>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </tbody>
            </table>

            <div className="py-4">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <ConfirmationModal
        onClose={() => setConfirmApproved(null)}
        onConfirm={() => handleApprove(confirmApproved.id)}
        isOpen={confirmApproved}
        buttonName={"duyệt"}
        message={"duyệt"}
      />

      <AnimatePresence>
        {selectedRequest && (
          <motion.div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRequest(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl p-8 w-full max-w-md shadow-lg border border-gray-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-2.5 rounded-xl">
                    <BookOpen className="text-purple-600 w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Chi tiết yêu cầu</h3>
                </div>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="space-y-4">
                {/* Mã yêu cầu */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-3.5">
                  <p className="text-xs font-medium text-gray-600 mb-1">Mã yêu cầu</p>
                  <p className="text-base font-semibold text-purple-600">{selectedRequest.code}</p>
                </div>

                {/* Người mượn */}
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-0.5">Người mượn</p>
                    <p className="text-sm text-gray-800">{selectedRequest.borrower?.fullName}</p>
                  </div>
                </div>

                {/* Ngày yêu cầu và trả */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-0.5">Ngày yêu cầu</p>
                      <p className="text-sm text-gray-800">{selectedRequest.requestDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-0.5">Trả dự kiến</p>
                      <p className="text-sm text-gray-800">{selectedRequest.returnDate}</p>
                    </div>
                  </div>
                </div>

                {/* Trạng thái */}
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-2">Trạng thái</p>
                  <span className="inline-flex items-center px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                    {statusMap[selectedRequest.status]}
                  </span>
                </div>

                {/* Lý do mượn */}
                {selectedRequest.reason && (
                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-600 mb-1">Lý do mượn</p>
                      <p className="text-sm text-gray-700 bg-gray-50 p-2.5 rounded-lg">{selectedRequest.reason}</p>
                    </div>
                  </div>
                )}

                {/* Lý do từ chối */}
                {selectedRequest.rejectReason && (
                  <div className="flex items-start gap-3 bg-red-50 p-3.5 rounded-xl border border-red-100">
                    <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-red-700 mb-1">Lý do từ chối</p>
                      <p className="text-sm text-red-600">{selectedRequest.rejectReason}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex justify-end mt-7">
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-200 transition-all duration-200 active:scale-95"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRejectModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRejectModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Từ chối yêu cầu</h3>
              </div>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Nhập lý do từ chối..."
                className="w-full border border-gray-200 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-red-500 transition-all resize-none"
                rows="4"
              />
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowRejectModal(null)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Hủy
                </button>
                <button
                  onClick={handleReject}
                  disabled={!rejectReason.trim()}
                  className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 font-medium disabled:opacity-50"
                >
                  Xác nhận từ chối
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
