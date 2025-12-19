import { Outlet, useLocation } from "react-router";
import { Menu } from "../components/menu/Menu";
import { Header } from "../components/header/Header";

export const MainLayout = () => {
    const { pathname } = useLocation();

    return (
        <div className="fixed h-screen w-screen bg-gray-100 flex">
            <Menu />
            <div className={`ml-64 flex-1 h-screen p-6 relative z-20 overflow-y-scroll scroll-smooth}`} >
                {pathname !== "/info" && <Header />}
                <Outlet />
            </div>
        </div>
    );
};