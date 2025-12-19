import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Trash2,
  User,
  UserCheck,
  UserX,
  Search,
  Shield,
  Mail,
  Calendar,
  Eye,
} from "lucide-react";
import userService from "../../service/userService";
import { useAlerts } from "../../context/AlertContext";
import ConfirmationModal from "../../components/modal/ConfirmationModal";
import { useAuth } from "../../context/AuthContext";
import UserDetailModal from "../../components/modal/UserDetailModal";
import Pagination from "../../components/pagination/Pagination";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showToggleModal, setShowToggleModal] = useState(null);
  const { addAlert } = useAlerts();
  const { user: currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const params = {
          page: currentPage, 
          size: 5,
        };
        const res = await userService.getAllUser(params);
        const list =  res?.data || [];
        const total = res?.totalPages || 1;
        setUsers(list);
        setTotalPages(total);
      } catch (error) {
        addAlert({
          type: "error",
          message:
            error?.response?.data?.message || "Lỗi tải danh sách người dùng",
        });
      }
    };

    fetchUsers();
  }, [currentPage, searchTerm]);

  const handleDelete = async (id) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setShowDeleteModal(null);
      addAlert({ type: "success", message: "Đã xóa người dùng thành công!" });
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message || "Không thể xóa người dùng này!",
      });
    }
  };

  const handleToggleActive = async (id) => {
    try {
      const res = await userService.toggleStatus(id);
      setUsers((prev) =>
        prev.map((u) =>
          u.account?.id === id
            ? {
                ...u,
                account: {
                  ...u.account,
                  status:
                    u.account.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                },
              }
            : u
        )
      );
      addAlert({
        type: "success",
        message: res.message || "Cập nhật trạng thái thành công!",
      });
    } catch (error) {
      addAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Lỗi máy chủ, vui lòng thử lại!",
      });
    }
  };

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto">
        {/* Search */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-4 py-4 bg-gray-50 rounded-xl border-2 border-transparent focus:border-[#70c2b4] focus:bg-white focus:ring-4 focus:ring-[#70c2b4]/10 outline-none transition-all text-gray-700 text-lg"
            />
          </div>
        </motion.div>

        {/* User List */}
        {users.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-lg p-16 text-center"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={48} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Không tìm thấy người dùng
            </h3>
            <p className="text-gray-500">
              Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
            </p>
          </motion.div>
        ) : (
          <div className="grid gap-4">
            {users.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-6 gap-4">
                  {/* Left: Info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <User size={28} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          {user.fullName}
                        </h3>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-mono rounded border border-gray-200">
                          {user.code}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Mail size={14} className="text-gray-400" />
                          <span className="truncate">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-gray-400" />
                          <span>
                            Tham gia:{" "}
                            {new Date(user.createdAt).toLocaleDateString(
                              "vi-VN"
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        user?.account?.roles?.some(
                          (r) => r.name === "ROLE_ADMIN"
                        )
                          ? "bg-purple-100 text-purple-700 border-purple-200"
                          : "bg-blue-100 text-blue-700 border-blue-200"
                      }`}
                    >
                      <Shield size={12} className="inline mr-1" />
                      {user?.account?.roles?.some(
                        (r) => r.name === "ROLE_ADMIN"
                      )
                        ? "Quản trị"
                        : "Người dùng"}
                    </span>

                    <span
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                        user?.account?.status === "ACTIVE"
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {user?.account?.status === "ACTIVE" ? (
                        <UserCheck size={14} />
                      ) : (
                        <UserX size={14} />
                      )}
                      {user?.account?.status === "ACTIVE"
                        ? "Hoạt động"
                        : "Không hoạt động"}
                    </span>

                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowToggleModal(user)}
                        disabled={user.id === currentUser.id}
                        className={`p-2.5 rounded-lg transition-all ${
                          user.account.status === "ACTIVE"
                            ? "bg-orange-100 text-orange-600 hover:bg-orange-200"
                            : "bg-green-100 text-green-600 hover:bg-green-200"
                        } ${
                          user.id === currentUser.id
                            ? "opacity-20 cursor-not-allowed"
                            : ""
                        }`}
                      >
                        {user.account.status === "ACTIVE" ? (
                          <UserX size={18} />
                        ) : (
                          <UserCheck size={18} />
                        )}
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedUser(user)}
                        className="p-2.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all"
                        title="Xem chi tiết"
                      >
                        <Eye size={18} />
                      </motion.button>

                      <motion.button
                        disabled
                        onClick={() => setShowDeleteModal(user)}
                        className="p-2.5 bg-red-100 text-red-300 rounded-lg transition-all"
                        title="Tính năng đang phát triển"
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>

      {showToggleModal && (
        <ConfirmationModal
          isOpen={!!showToggleModal}
          message={
            showToggleModal.account.status === "ACTIVE"
              ? "Khóa tài khoản này?"
              : "Mở khóa tài khoản này?"
          }
          onClose={() => setShowToggleModal(null)}
          onConfirm={() => handleToggleActive(showToggleModal.account.id)}
          buttonName="Thay đổi"
        />
      )}

      {showDeleteModal && (
        <ConfirmationModal
          isOpen={!!showDeleteModal}
          message={`Xóa người dùng "${showDeleteModal.fullName}"?`}
          onClose={() => setShowDeleteModal(null)}
          onConfirm={() => handleDelete(showDeleteModal.id)}
          buttonName="Xóa"
        />
      )}

      <UserDetailModal
        isOpen={!!selectedUser}
        userData={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}
