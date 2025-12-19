import { useState } from "react";
import {
    X, Mail, Phone, MapPin, User, Calendar, Badge,
    Edit2, Download, Share2, Copy, Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UserDetailModal({ isOpen, userData, onClose }) {
    const [copiedField, setCopiedField] = useState(null);

    if (!isOpen || !userData) return null; // 🧩 chỉ render khi mở và có dữ liệu

    const copyToClipboard = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const getStatusColor = (status) =>
        status === "ACTIVE"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700";

    const getRoleColor = (role) => {
        const colors = {
            ADMIN: "from-purple-500 to-pink-500",
            USER: "from-blue-500 to-cyan-500",
        };
        return colors[role] || "from-gray-500 to-gray-600";
    };

    const getGenderDisplay = (gender) => {
        return gender === "nam" ? "👨 Nam" : gender === "nữ" ? "👩 Nữ" : gender;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    const fieldVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.4, ease: "easeOut" },
        },
        hover: { scale: 1.02, transition: { duration: 0.2 } },
    };

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                <motion.div
                    className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    {/* Header */}
                    <motion.div className="relative flex items-center justify-center h-10 mb-2">
                        {/* Title */}
                        <h2 className="text-xl font-semibold text-gray-800">
                            Thông tin cá nhân
                        </h2>

                        {/* Close Button */}
                        <motion.button
                            onClick={onClose}
                            className="absolute right-4 bg-black/20 hover:bg-black/40 p-2 rounded-full backdrop-blur-sm transition-all duration-300 z-10"
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <X className="h-4 w-4 text-white" />
                        </motion.button>
                    </motion.div>


                    {/* Nội dung */}
                    <motion.div
                        className="p-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Thông tin cơ bản */}
                        <motion.div className="mb-6 pt-4" variants={itemVariants}>
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <div className="flex items-center">
                                        <p className="text-3xl font-bold text-gray-800 mb-1 mr-2"> {userData.fullName}</p>
                                        {userData.account?.roles?.map((r, i) => (
                                            <motion.div
                                                key={i}
                                                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                                                whileHover={{ scale: 1.05, y: -2 }}
                                            >
                                                {r.name}
                                            </motion.div>
                                        ))}

                                    </div>
                                    <p className="text-gray-500 flex items-center space-x-2">
                                        <span className="text-lg">@</span>
                                        <span>{userData.account.username}</span>
                                    </p>
                                </div>
                                <span
                                    className={`px-4 py-2 rounded-full text-sm font-semibold inline-block ${getStatusColor(
                                        userData.account.status
                                    )}`}
                                >
                                    {userData.account.status}
                                </span>
                            </div>

                        </motion.div>


                        {/* Divider */}
                        <motion.div
                            className="h-px bg-gradient-to-r from-gray-200 via-purple-200 to-gray-200 mb-6"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        />

                        {/* Information Grid */}
                        <motion.div
                            className="grid grid-cols-2 gap-4 mb-6"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Email */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <Mail className="h-4 w-4 mr-2 text-purple-500" />
                                    Email
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-800 font-medium truncate">{userData.email}</p>
                                    <motion.button
                                        onClick={() => copyToClipboard(userData.email, 'email')}
                                        className="ml-2 text-purple-500 hover:text-purple-700 transition-colors duration-300"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {copiedField === 'email' ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Check className="h-5 w-5 text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <Copy className="h-5 w-5" />
                                        )}
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                            {/* Phone */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <Phone className="h-4 w-4 mr-2 text-blue-500" />
                                    Điện thoại
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-800 font-medium">{userData.phone}</p>
                                    <motion.button
                                        onClick={() => copyToClipboard(userData.phone, 'phone')}
                                        className="ml-2 text-blue-500 hover:text-blue-700 transition-colors duration-300"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {copiedField === 'phone' ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Check className="h-5 w-5 text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <Copy className="h-5 w-5" />
                                        )}
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                            {/* Date of Birth */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                                    Ngày sinh
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-800 font-medium">{new Date(userData.dob).toLocaleDateString('vi-VN')}</p>
                                    <motion.button
                                        onClick={() => copyToClipboard(userData.dob, 'dob')}
                                        className="ml-2 text-orange-500 hover:text-orange-700 transition-colors duration-300"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {copiedField === 'dob' ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Check className="h-5 w-5 text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <Copy className="h-5 w-5" />
                                        )}
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                            {/* Gender */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <User className="h-4 w-4 mr-2 text-pink-500" />
                                    Giới tính
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-800 font-medium">{getGenderDisplay(userData.gender)}</p>
                                </motion.div>
                            </motion.div>

                            {/* User Code */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <Badge className="h-4 w-4 mr-2 text-green-500" />
                                    Mã người dùng
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-800 font-medium font-mono">{userData.code}</p>
                                    <motion.button
                                        onClick={() => copyToClipboard(userData.code, 'code')}
                                        className="ml-2 text-green-500 hover:text-green-700 transition-colors duration-300"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {copiedField === 'code' ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Check className="h-5 w-5 text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <Copy className="h-5 w-5" />
                                        )}
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                            {/* User ID */}
                            <motion.div className="group" variants={fieldVariants}>
                                <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                    <Badge className="h-4 w-4 mr-2 text-indigo-500" />
                                    ID
                                </label>
                                <motion.div
                                    className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-3 flex items-center justify-between"
                                    whileHover="hover"
                                    variants={fieldVariants}
                                >
                                    <p className="text-gray-700 font-mono text-sm truncate">{userData.id}</p>
                                    <motion.button
                                        onClick={() => copyToClipboard(userData.id, 'id')}
                                        className="ml-2 text-indigo-500 hover:text-indigo-700 transition-colors duration-300 flex-shrink-0"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {copiedField === 'id' ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Check className="h-5 w-5 text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <Copy className="h-5 w-5" />
                                        )}
                                    </motion.button>
                                </motion.div>
                            </motion.div>
                        </motion.div>

                        {/* Address */}
                        <motion.div className="group mb-6" variants={itemVariants}>
                            <label className="text-sm font-semibold text-gray-600 flex items-center mb-2">
                                <MapPin className="h-4 w-4 mr-2 text-red-500" />
                                Địa chỉ
                            </label>
                            <motion.div
                                className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4"
                                whileHover={{ scale: 1.02, y: -2 }}
                                transition={{ duration: 0.2 }}
                            >
                                <p className="text-gray-800 font-medium leading-relaxed">{userData.address}</p>
                            </motion.div>
                        </motion.div>

                        {/* Timeline */}
                        <motion.div
                            className="grid grid-cols-2 gap-4"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.div
                                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-l-4 border-blue-500"
                                variants={fieldVariants}
                                whileHover={{ scale: 1.05, y: -2 }}
                            >
                                <motion.p
                                    className="text-xs font-semibold text-gray-600 mb-1"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    Ngày tạo
                                </motion.p>
                                <p className="text-gray-800 font-semibold">{new Date(userData.createdAt).toLocaleDateString('vi-VN')}</p>
                            </motion.div>
                            <motion.div
                                className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-l-4 border-purple-500"
                                variants={fieldVariants}
                                whileHover={{ scale: 1.05, y: -2 }}
                            >
                                <motion.p
                                    className="text-xs font-semibold text-gray-600 mb-1"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.65 }}
                                >
                                    Cập nhật lần cuối
                                </motion.p>
                                <p className="text-gray-800 font-semibold">{new Date(userData.updatedAt).toLocaleDateString('vi-VN')}</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </AnimatePresence >
    );
}
