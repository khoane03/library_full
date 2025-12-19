import {
    Eye,
    EyeOff,
    User,
    MapPin,
    Calendar,
    Mail,
    Phone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router";
import { Stepper } from "../../components/stepper/Stepper";
import { useAlerts } from "../../context/AlertContext";
import authService from "../../service/authService";
import { useAuth } from "../../context/AuthContext";
import userService from "../../service/userService";

// =======================================================
// STEP 1 - Đăng ký tài khoản
// =======================================================
const RegisterAccount = ({ setCurrentStep }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { addAlert } = useAlerts();
    const { login: loginUser } = useAuth();

    const formRef = useRef(null);
    useEffect(() => {
        formRef.current?.focus();
    }, []);

    const handleRegisterAccount = async () => {
        if (!username || !password || !confirmPassword) {
            return addAlert({
                type: "warning",
                message: "Vui lòng điền đầy đủ thông tin!",
            });
        }

        if (password !== confirmPassword) {
            return addAlert({
                type: "error",
                message: "Mật khẩu xác nhận không khớp!",
            });
        }

        try {
            setLoading(true);
            await authService.signup(username, password);

            addAlert({
                type: "success",
                message: "Đăng ký tài khoản thành công!",
            });

            setUsername("");
            setPassword("");
            setConfirmPassword("");

            const login = await authService.login(username, password);
            await loginUser(login.accessToken, login.refreshToken);

            setTimeout(() => setCurrentStep((prev) => prev + 1), 800);
        } catch (error) {
            addAlert({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Đăng ký thất bại, vui lòng thử lại!",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h2 className="font-semibold text-2xl text-center py-4">
                Đăng Ký Tài Khoản
            </h2>

            {/* Username */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between">
                <input
                    ref={formRef}
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="flex-1 bg-transparent focus:outline-none px-2"
                    placeholder="Tài khoản"
                />
                <User className="text-gray-500" />
            </div>

            {/* Password */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between mt-3">
                <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 bg-transparent focus:outline-none px-2"
                    placeholder="Nhập mật khẩu"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 hover:text-gray-700 transition duration-200 ease-in-out"
                >
                    {showPassword ? <Eye /> : <EyeOff />}
                </button>
            </div>

            {/* Confirm Password */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between mt-3">
                <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="flex-1 bg-transparent focus:outline-none px-2"
                    placeholder="Nhập lại mật khẩu"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 hover:text-gray-700 transition duration-200 ease-in-out"
                >
                    {showPassword ? <Eye /> : <EyeOff />}
                </button>
            </div>

            {/* Submit */}
            <div className="w-full max-w-sm mt-3">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    onClick={handleRegisterAccount}
                    disabled={loading}
                    className={`w-full text-white font-semibold py-2.5 rounded-2xl mt-2 transition-colors ${loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-[#f17ab6] hover:bg-[#fd0b84]"
                        }`}
                >
                    {loading ? "Đang xử lý..." : "Đăng ký tài khoản"}
                </motion.button>
            </div>
        </>
    );
};

// =======================================================
// STEP 2 - Đăng ký thông tin cá nhân
// =======================================================
const RegisterInfo = ({ setCurrentStep, currentStep }) => {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        dob: "",
        gender: "",
    });

    const { addAlert } = useAlerts();
    const { getCurrentUser } = useAuth();
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    try {
                        const res = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                        );
                        const data = await res.json();
                        setForm((prev) => ({
                            ...prev,
                            address: data?.display_name || `${latitude}, ${longitude}`,
                        }));
                    } catch (err) {
                        console.error("Lỗi lấy địa chỉ:", err);
                        setForm((prev) => ({
                            ...prev,
                            address: `${latitude}, ${longitude}`,
                        }));
                    }
                },
                () => addAlert({ type: "error", message: "Không thể lấy vị trí hiện tại!" })
            );
        } else {
            addAlert({ type: "error", message: "Trình duyệt không hỗ trợ Geolocation!" });
        }
    };

    const validateForm = () => {
        if (!form.fullName || !form.email || !form.phone || !form.dob || !form.gender) {
            addAlert({ type: "error", message: "Vui lòng điền đầy đủ thông tin!" });
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            addAlert({ type: "error", message: "Email không hợp lệ!" });
            return false;
        }
        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        try {
            await userService.createUser(form);
            addAlert({ type: "success", message: "Đăng ký thông tin thành công!" });
            await getCurrentUser();
            setTimeout(() => setCurrentStep(currentStep + 1), 1000);
        } catch (error) {
            addAlert({
                type: "error",
                message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Đăng ký thất bại, vui lòng thử lại!",
            });
        }

    };

    return (
        <div className="flex flex-col gap-3 items-center w-full">
            {/* Full name */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm">
                <User className="text-gray-500" />
                <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Họ và tên"
                    className="flex-1 bg-transparent focus:outline-none px-2"
                />
            </div>

            {/* Email */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm">
                <Mail className="text-gray-500" />
                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="Email"
                    className="flex-1 bg-transparent focus:outline-none px-2"
                />
            </div>

            {/* Phone */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm">
                <Phone className="text-gray-500" />
                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="text"
                    placeholder="Số điện thoại"
                    className="flex-1 bg-transparent focus:outline-none px-2"
                />
            </div>

            {/* Date of Birth */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between">
                <input
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    type="date"
                    className="flex-1 bg-transparent focus:outline-none px-2 text-gray-600"
                    placeholder="Ngày sinh"
                />
                <Calendar className="text-gray-500" />
            </div>

            {/* Address */}
            <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between">
                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    type="text"
                    className="flex-1 bg-transparent focus:outline-none px-2"
                    placeholder="Địa chỉ"
                />
                <MapPin
                    className="text-gray-500 cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={handleGetLocation}
                />
            </div>

            {/* Gender */}
            <div className="flex items-center justify-between bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm">
                {["nam", "nữ", "khác"].map((g) => (
                    <label key={g} className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={form.gender === g}
                            onChange={handleChange}
                            className="accent-pink-500"
                        />
                        <span className="capitalize">{g}</span>
                    </label>
                ))}
            </div>

            {/* Submit */}
            <div className="w-full max-w-sm">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    onClick={handleSubmit}
                    className="w-full bg-[#f17ab6] hover:bg-[#fd0b84] text-white font-semibold py-2.5 rounded-2xl mt-2"
                >
                    Đăng ký thông tin
                </motion.button>
            </div>
        </div>
    );
};

// =======================================================
// PAGE CHÍNH
// =======================================================
export const SignUpPage = () => {
    const { addAlert } = useAlerts();
    const [currentStep, setCurrentStep] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const navigation = useNavigate();

    useEffect(() => {
        if (currentStep === 2 && !isFinished) {
            setIsFinished(true);
            addAlert({ type: "success", message: "Hoàn tất đăng ký!" });
            setTimeout(() => {
                navigation("/");
            }, 2000);
        }
    }, [currentStep, isFinished, addAlert, navigation]);

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return <RegisterAccount setCurrentStep={setCurrentStep} currentStep={currentStep} />;
            case 1:
                return <RegisterInfo setCurrentStep={setCurrentStep} currentStep={currentStep} />;
            case 2:
                document.title = "Thư viện";
                return (
                    <div className="text-center mt-10">
                        <h2 className="text-2xl font-semibold text-green-600">
                            🎉 Đăng ký thành công!
                        </h2>
                        <p className="text-gray-600">Chuyển hướng sau 2 giây...</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 md:rounded-4xl w-full h-full overflow-hidden select-none">
            <motion.div
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex-7 flex flex-col gap-4 items-center md:justify-center h-full mx-2 md:px-4"
            >
                <Stepper currentStep={currentStep} />
                {renderStepContent()}
            </motion.div>

            <motion.div
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex-5 md:flex-7 flex flex-col items-center justify-center 
                 bg-[#70c2b4] md:rounded-r-4xl md:rounded-l-[35%] rounded-b-[25%]"
            >
                <h1 className="text-4xl font-semibold">Bạn đã có tài khoản?</h1>
                <span className="text-lg mt-2">Đăng nhập ngay?</span>
                <Link
                    to="/auth"
                    className="p-2 border rounded-2xl mt-2 hover:scale-105 transition-transform duration-300"
                >
                    Đăng Nhập
                </Link>
            </motion.div>
        </div>
    );
};


