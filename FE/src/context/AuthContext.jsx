import { createContext, useState, useContext, useEffect, use } from "react";
import userService from "../service/userService";
import { setAccessToken, setRefreshToken, getAccessToken, removeAccessToken } from "../service/storeService";
import { useAlerts } from "./AlertContext";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const { addAlert } = useAlerts();

    const login = async (accessToken, refreshToken) => {
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
    };

    const logout = () => {
        removeAccessToken();
        addAlert({
            type: "success",
            message:
                "Đăng xuất thành công",
        });
        setTimeout(() => {
            window.location.href = '/auth';
            setUser(null);
        }, 2000);
    };

    const getCurrentUser = async () => {
        try {
            const userData = await userService.getUserLogin();
            setUser(userData);
        } catch (err) {
            console.error("Error fetching user:", err);
        }
    };


    useEffect(() => {
        const token = getAccessToken();
        if (token) {
            getCurrentUser();
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout, getCurrentUser }}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth = () => useContext(AuthContext);