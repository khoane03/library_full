import { useAuth } from "../../context/AuthContext";
import { LogOut, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Cart } from "../Cart/Cart";

export const Header = () => {
    const { user, logout } = useAuth();
    const [cartOpen, setCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const loadCart = () => {
            if (!user) {
                setCartItems([]);
                return;
            }
            const saved = JSON.parse(localStorage.getItem(`cart_${user.id}`)) || [];
            setCartItems(saved);
        };

        loadCart(); // chạy 1 lần khi vào
        window.addEventListener("cartUpdated", loadCart); // lắng nghe sự kiện

        return () => window.removeEventListener("cartUpdated", loadCart);
    }, [user]);



    return (
        <>
            <motion.header
                className="w-full h-16 bg-white shadow-xl flex items-center justify-between px-6 sticky top-0 z-50 rounded-2xl select-none border border-gray-200"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                {/* Logo / Tên người dùng */}
                <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                        <span className="text-gray-600 font-bold">
                            {user?.fullName?.[0]?.toUpperCase() || "U"}
                        </span>
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="text-gray-800 font-semibold">{user?.fullName || "Người dùng"}</span>
                        <span className="text-gray-500 text-xs">{user?.account?.roles?.map(r => r.name).join(", ")}</span>
                    </div>
                </motion.div>


                {/* Bên phải */}
                <div className="flex items-center gap-4">
                    {/* Chỉ ROLE_USER mới thấy giỏ hàng */}
                    {user?.account?.roles.some(role => role.name === "ROLE_USER") && (
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setCartOpen(true)}
                            className="relative p-2 rounded-full hover:bg-gray-100 transition"
                        >
                            <ShoppingCart className="text-[#0d5777]" size={22} />
                            {cartItems.length > 0 && (
                                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                                    {cartItems.length}
                                </span>
                            )}
                        </motion.button>
                    )}


                    {/* Logout */}
                    <motion.button
                        onClick={logout}
                        className="p-2 rounded-full hover:bg-gray-100 transition"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <LogOut className="text-gray-600 hover:text-red-500" />
                    </motion.button>
                </div>
            </motion.header>

            {/* Modal giỏ hàng */}
            <Cart cartOpen={cartOpen} setCartOpen={setCartOpen} cartItems={cartItems} setCartItems={setCartItems} />
        </>
    );
};
