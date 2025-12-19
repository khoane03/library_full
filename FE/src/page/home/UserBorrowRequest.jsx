import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import requestBorrowService from "../../service/requestBorrowService";
import { useAuth } from "../../context/AuthContext";

const UserBorrowRequests = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await requestBorrowService.getRequestByUserIds(user.id, { size: 10000 })
        setRequests(res.data || []);
        console.log(res)
      } catch (error) {
        console.error("Error fetching requests:", error);
      }
    };
    if (user?.id) fetchRequests();
  }, [user]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

  const statusMap = {
    PENDING: { text: "Đang chờ", color: "text-amber-700", bg: "bg-amber-100", icon: Clock },
    APPROVED: { text: "Đã duyệt", color: "text-emerald-700", bg: "bg-emerald-100", icon: CheckCircle },
    REJECTED: { text: "Từ chối", color: "text-red-700", bg: "bg-red-100", icon: XCircle },
    COMPLETED: { text: "Hoàn tất", color: "text-blue-700", bg: "bg-blue-100", icon: AlertCircle },
  };

  const allBooks = requests.flatMap((r) => r.listBooks || []);
  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "PENDING").length,
    approved: requests.filter((r) => r.status === "APPROVED").length,
    rejected: requests.filter((r) => r.status === "REJECTED").length,
  };

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-8">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-[#0d5777] via-[#3a8a9f] to-[#70c2b4]" />
            <div className="p-8">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-2xl flex items-center justify-center shadow-lg">
                  <BookOpen size={32} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-1">Yêu cầu mượn sách</h1>
                  <p className="text-gray-500">Theo dõi trạng thái các yêu cầu mượn của bạn</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <StatCard title="Tổng" value={stats.total} color="blue" />
                <StatCard title="Đang chờ" value={stats.pending} color="amber" />
                <StatCard title="Đã duyệt" value={stats.approved} color="emerald" />
                <StatCard title="Từ chối" value={stats.rejected} color="red" />

              </div>
            </div>
          </div>
        </motion.div>

        {/* Request list */}
        {requests.length === 0 ? (
          <EmptyState />
        ) : (
          requests.map((req, i) => {
            const statusCfg = statusMap[req.status] || statusMap.PENDING;
            const StatusIcon = statusCfg.icon;
            return (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 mb-6 overflow-hidden"
              >
                <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-wrap justify-between items-center text-sm text-gray-700">
                  <p>
                    <span className="font-semibold">Mã yêu cầu:</span> {req.code}
                  </p>
                  <p>
                    <span className="font-semibold">Ngày yêu cầu:</span> {formatDate(req.requestDate)}
                  </p>
                  <div className="flex items-center gap-1">
                    <StatusIcon className={`${statusCfg.color}`} size={16} />
                    <span className={`${statusCfg.color} font-semibold`}>
                      {statusCfg.text}
                    </span>
                  </div>
                  {req.status === "REJECTED" && (
                    <p className="text-sm text-red-500 italic">
                      Lý do: {req.rejectReason || "Không có lý do cụ thể"}
                    </p>
                  )}


                </div>

                {/* Danh sách sách trong yêu cầu */}
                <div className="divide-y divide-gray-100">
                  {req.listBooks.map((book, idx) => (
                    <div key={idx} className="p-5 flex items-center gap-5">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-xl flex items-center justify-center">
                        <BookOpen className="text-white" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 truncate">{book.name}</h3>
                        <p className="text-sm text-gray-600">ID: {book.bookId}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => {
  const colorMap = {
    blue: "from-blue-50 to-cyan-50 border-blue-100 text-blue-700",
    amber: "from-amber-50 to-yellow-50 border-amber-100 text-amber-700",
    emerald: "from-emerald-50 to-green-50 border-emerald-100 text-emerald-700",
    red: "from-red-50 to-orange-50 border-red-100 text-red-700",
  };
  return (
    <div className={`bg-gradient-to-br ${colorMap[color]} p-4 rounded-2xl border`}>
      <p className="text-sm opacity-70 font-medium mb-1">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
};

const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-white rounded-2xl shadow-lg p-16 text-center"
  >
    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
      <BookOpen size={48} className="text-gray-300" />
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có yêu cầu nào</h3>
    <p className="text-gray-500">Gửi yêu cầu mượn sách và theo dõi trạng thái tại đây</p>
  </motion.div>
);

export default UserBorrowRequests;
