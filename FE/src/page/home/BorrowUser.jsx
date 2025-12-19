import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  XCircle,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import borrowService from "../../service/borrowService";
import { useAlerts } from "../../context/AlertContext";

const BorrowedBooks = () => {
  const [borrowedBooks, setBorrowedBooks] = useState([]); 
  const { user } = useAuth();
  const { addAlert } = useAlerts();

  useEffect(() => {
    const fetchBorrowUser = async () => {
      try {
        const res = await borrowService.getAllByUserId({}, user?.id );
        console.log(res)
        setBorrowedBooks(res.data || []);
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
    fetchBorrowUser();
  }, [user]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getStatusConfig = (status) => {
    const configs = {
      BORROWED: {
        text: "Đang mượn",
        bg: "bg-blue-100",
        color: "text-blue-700",
        icon: Clock,
      },
      OVERDUE: {
        text: "Quá hạn",
        bg: "bg-red-100",
        color: "text-red-700",
        icon: AlertCircle,
      },
      RETURNED: {
        text: "Đã trả",
        bg: "bg-green-100",
        color: "text-green-700",
        icon: CheckCircle,
      },
      LOST: {
        text: "Mất sách",
        bg: "bg-gray-100",
        color: "text-gray-700",
        icon: XCircle,
      },
    };
    return configs[status] || configs["BORROWED"];
  };

  // Gộp tất cả sách để tính thống kê
  const allBooks = borrowedBooks.flatMap((b) => b.listBooks || []);
  const stats = {
    total: allBooks.length,
    borrowing: allBooks.filter((b) => b.status === "BORROWED").length,
    overdue: allBooks.filter((b) => b.status === "OVERDUE").length,
    returned: allBooks.filter((b) => b.status === "RETURNED").length,
    lost: allBooks.filter((b) => b.status === "LOST").length,
  };

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-[#0d5777] via-[#3a8a9f] to-[#70c2b4]" />
            <div className="p-8">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-2xl flex items-center justify-center shadow-lg">
                  <BookOpen size={32} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-1">
                    Sách đang mượn
                  </h1>
                  <p className="text-gray-500">
                    Quản lý và theo dõi tất cả các lượt mượn của bạn
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <StatCard title="Tổng số" value={stats.total} color="blue" />
                <StatCard
                  title="Đang mượn"
                  value={stats.borrowing}
                  color="purple"
                />
                <StatCard title="Quá hạn" value={stats.overdue} color="red" />
                <StatCard title="Đã trả" value={stats.returned} color="green" />
                <StatCard title="Mất" value={stats.lost} color="gray" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Borrow Sessions */}
        {borrowedBooks.length === 0 ? (
          <EmptyState />
        ) : (
          borrowedBooks.map((session, i) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 mb-6 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <div className="flex flex-wrap justify-between items-center text-sm text-gray-700">
                  <p>
                    <span className="font-semibold">Mã mượn:</span>{" "}
                    {session.code}
                  </p>
                  <p>
                    <span className="font-semibold">Người mượn:</span>{" "}
                    {session.borrower}
                  </p>
                  <p>
                    <span className="font-semibold">Thủ thư:</span>{" "}
                    {session.lender}
                  </p>
                  <p>
                    <span className="font-semibold">Ngày mượn:</span>{" "}
                    {formatDate(session.borrowDate)}
                  </p>
                  <p>
                    <span className="font-semibold">Hạn trả:</span>{" "}
                    {formatDate(session.dueDate)}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {session.listBooks.map((book, idx) => {
                  const statusCfg = getStatusConfig(book.status);
                  const StatusIcon = statusCfg.icon;
                  return (
                    <div key={idx} className="p-5 flex items-center gap-5">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-xl flex items-center justify-center">
                        <BookOpen className="text-white" size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          {book.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {book.author} — {book.category}
                        </p>
                      </div>
                      <div
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${statusCfg.bg} ${statusCfg.color}`}
                      >
                        <StatusIcon size={14} />
                        {statusCfg.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => {
  const colorMap = {
    blue: "from-blue-50 to-cyan-50 border-blue-100 text-blue-700",
    purple: "from-purple-50 to-pink-50 border-purple-100 text-purple-700",
    red: "from-red-50 to-orange-50 border-red-100 text-red-700",
    green: "from-green-50 to-emerald-50 border-green-100 text-green-700",
    gray: "from-gray-50 to-gray-100 border-gray-200 text-gray-700",
  };
  return (
    <div
      className={`bg-gradient-to-br ${colorMap[color]} p-4 rounded-2xl border`}
    >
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
    <h3 className="text-xl font-bold text-gray-800 mb-2">Không có sách nào</h3>
    <p className="text-gray-500">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
  </motion.div>
);

export default BorrowedBooks;
