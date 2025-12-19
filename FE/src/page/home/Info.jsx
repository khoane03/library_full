import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Edit, Mail, Phone, MapPin } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Info() {
  const { user } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {
    console.log("Changing password...");
    setShowPasswordModal(false);
  };

  return (
    <motion.div
      className="min-h-screen pt-6 text-gray-800 px-4 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header với avatar */}
      <div className="bg-gradient-to-br from-[#0d5777] via-[#3a8a9f] to-[#70c2b4] text-white rounded-3xl p-8 shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30 shadow-lg">
            <User size={48} className="text-white" />
          </div>
          
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-3xl font-bold mb-2">Xin chào, {user?.fullName}!</h1>
            <p className="text-white/90 flex items-center justify-center sm:justify-start gap-2">
              <Mail size={16} /> {user?.email}
            </p>
          </div>

          <button
            onClick={() => setShowPasswordModal(true)}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 border border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl"
          >
            <Lock size={18} />
            Đổi mật khẩu
          </button>
        </div>
      </div>

      {/* Thông tin cá nhân */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl shadow-lg mb-8 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#0d5777] flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-xl flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              Thông tin cá nhân
            </h2>
            <button className="text-[#70c2b4] hover:text-[#0d5777] transition-colors flex items-center gap-2 font-medium">
              <Edit size={18} />
              Chỉnh sửa
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-2xl border border-blue-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <User size={22} className="text-[#0d5777]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Họ và tên</p>
                  <p className="font-semibold text-gray-800 text-lg">{user?.fullName}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border border-purple-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Mail size={22} className="text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-semibold text-gray-800 text-lg break-all">{user?.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Phone size={22} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Số điện thoại</p>
                  <p className="font-semibold text-gray-800 text-lg">{user?.phone}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-5 rounded-2xl border border-orange-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <MapPin size={22} className="text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Địa chỉ</p>
                  <p className="font-semibold text-gray-800">{user?.address}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      {/* Modal đổi mật khẩu */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0d5777] to-[#70c2b4] rounded-xl flex items-center justify-center">
                <Lock size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Đổi mật khẩu</h3>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu hiện tại
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#70c2b4] focus:ring-4 focus:ring-[#70c2b4]/20 outline-none transition-all"
                  placeholder="Nhập mật khẩu hiện tại"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu mới
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#70c2b4] focus:ring-4 focus:ring-[#70c2b4]/20 outline-none transition-all"
                  placeholder="Nhập mật khẩu mới"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Xác nhận mật khẩu mới
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#70c2b4] focus:ring-4 focus:ring-[#70c2b4]/20 outline-none transition-all"
                  placeholder="Nhập lại mật khẩu mới"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                >
                  Hủy
                </button>
                <button
                  onClick={handleChangePassword}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}