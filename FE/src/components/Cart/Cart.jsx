import { ShoppingCart, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import requestBorrowService from "../../service/requestBorrowService";
import { useAlerts } from "../../context/AlertContext";

export const Cart = ({ cartOpen, setCartOpen, cartItems = [], setCartItems }) => {
  const { user } = useAuth();
  const [reason, setReason] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const {addAlert} = useAlerts();

  const handleRemove = (id) => {
    if (!user) return;
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem(`cart_${user.id}`, JSON.stringify(updated));
  };

  // 📘 Gửi yêu cầu mượn sách
  const handleBorrow = async () => {

    if (!reason.trim()) {
      addAlert({ type: "error", message: "Vui lòng nhập lý do mượn!" });
      return;
    }
    if (!returnDate) {
      addAlert({ type: "error", message: "Vui lòng chọn ngày trả!" });
      return;
    }

    if (cartItems.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    const payload = {
      reason,
      returnDate,
      bookIds: cartItems.map((b) => b.id),
    };

    try {
      await requestBorrowService.createRequestBorrow(payload);
      addAlert({
        type: "success",
        message: `Đã gửi yêu cầu mượn sách`,
      });

      setCartItems([]);
      localStorage.setItem(`cart_${user.id}`, JSON.stringify([]));
      setCartOpen(false);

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

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex justify-center items-center z-[999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl relative"
          >
            <button
              onClick={() => setCartOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-[#0d5777] mb-4 flex items-center gap-2">
              <ShoppingCart /> Giỏ hàng của bạn
            </h3>

            {/* Danh sách sách trong giỏ */}
            {cartItems.length === 0 ? (
              <p className="text-gray-500 text-center">Giỏ hàng trống.</p>
            ) : (
              <ul className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="border rounded-lg p-3 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.author}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleRemove(item.id)}
                      className="text-red-500 hover:text-red-600 text-sm"
                    >
                      Xóa
                    </motion.button>
                  </li>
                ))}
              </ul>
            )}

            {/* Nhập lý do và ngày trả */}
            {cartItems.length > 0 && (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lý do mượn
                  </label>
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Nhập lý do mượn sách..."
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#0d5777] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ngày trả dự kiến
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#0d5777] outline-none"
                  />
                </div>
              </div>
            )}

            {/* Nút gửi yêu cầu */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full bg-gradient-to-r from-[#0d5777] to-[#70c2b4] text-white py-2 rounded-xl"
              onClick={handleBorrow}
            >
              📘 Đăng ký mượn sách
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
