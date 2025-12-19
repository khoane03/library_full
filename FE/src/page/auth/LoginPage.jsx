import { Eye, EyeOff, User } from "lucide-react";
import { useState, useCallback, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion";
import authService from "../../service/authService";
import { useAuth } from "../../context/AuthContext";
import { useAlerts } from "../../context/AlertContext";

export const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const formRef = useRef(null);
    const { login: loginUser, getCurrentUser } = useAuth();
    const navigate = useNavigate();
    const { addAlert } = useAlerts();

    const handleLogin = async () => {
        try {
            const response = await authService.login(username, password);
            console.log(response)
            await loginUser(response.accessToken, response.refreshToken);
            await getCurrentUser();
            navigate("/");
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

    const togglePasswordVisibility = useCallback(() => {
        setShowPassword((prev) => !prev);
    }, []);

    useEffect(() => {
        formRef.current?.focus();
    }, []);

    return (
        <div className="flex flex-col md:flex-row gap-4 md:rounded-4xl w-full h-full overflow-hidden select-none">
            <motion.div
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 0, opacity: 1, scaleX: 10, originX: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="flex-5 md:flex-7 flex flex-col items-center justify-center 
        bg-[#70c2b4] md:rounded-l-4xl md:rounded-r-[35%] rounded-b-[25%]"
            >
                <h1 className="text-4xl font-semibold">Chào bạn, trở lại!</h1>
                <span className="text-lg mt-2">Bạn chưa có tài khoản?</span>
                <Link
                    to="register"
                    className="p-2 border rounded-2xl mt-2 hover:scale-105 transition-transform duration-300"
                >
                    Đăng ký
                </Link>
            </motion.div>

            <motion.div
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex-7 flex flex-col gap-4 items-center md:justify-center h-full mx-2 md:px-4"
            >
                <h2 className="font-semibold text-2xl text-center py-4">Đăng nhập</h2>

                <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between">
                    <input
                        ref={formRef}
                        type="text"
                        className="flex-1 bg-transparent focus:outline-none px-2"
                        placeholder="Tài khoản"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <User className="text-gray-500" />
                </div>

                <div className="flex items-center bg-gray-200 px-3 py-3 rounded-2xl w-full max-w-sm justify-between">
                    <input
                        type={showPassword ? "text" : "password"}
                        className="flex-1 bg-transparent focus:outline-none px-2"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleLogin();
                        }}
                    />
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="text-gray-500 hover:text-gray-700 transition duration-200 ease-in-out"
                        aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                </div>

                <div className="flex items-center justify-between w-full max-w-sm px-2">
                    <label
                        htmlFor="remember-me"
                        className="inline-flex items-center cursor-pointer"
                    >
                        <input
                            type="checkbox"
                            id="remember-me"
                            className="h-4 w-4 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700 dark:text-gray-500">
                            Nhớ mật khẩu
                        </span>
                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-sm text-blue-500 hover:underline"
                    >
                        Quên mật khẩu?
                    </Link>
                </div>

                <div className="w-full max-w-sm">
                    <button
                        className="w-full bg-[#f17ab6] hover:bg-[#fd0b84] hover:scale-105 text-white font-semibold py-2.5 rounded-2xl transition-all duration-300 mt-2"
                        onClick={handleLogin}
                    >
                        Đăng nhập
                    </button>
                </div>

            </motion.div>

        </div>
    );
};
