import {
  ArrowUpIcon,
  BookOpenCheck,
  ChartNoAxesColumn,
  CircleFadingArrowUp,
  Command,
  Info,
  LayoutGrid,
  ListCollapse,
  ShieldUser,
  UserCog,

} from "lucide-react";
import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

const MENU_ITEMS = [
  { icon: LayoutGrid, text: "Trang chủ", link: "/" },
  { icon: ChartNoAxesColumn, text: "Tổng Quan", link: "/overview" },
  { icon: UserCog, text: "Quản lý tài khoản", link: "/user" },
  { icon: Command, text: "Quản lý Sách", link: "/books" },
  { icon: CircleFadingArrowUp, text: "Xử lý yêu cầu", link: "/request" },
  { icon: ArrowUpIcon, text: "Yêu cầu mượn sách", link: "/user-request" },
  { icon: ShieldUser, text: "Quản lý Mượn sách", link: "/borrow" },
  { icon: ListCollapse, text: "Quản lý Danh mục", link: "/category" },
  { icon: BookOpenCheck, text: "Sách đang mượn", link: "/borrow-user" },
  { icon: Info, text: "Thông tin", link: "/info" },
];


const getNavLinkClass = (isActive) =>
  `p-3 font-bold flex items-center gap-3 rounded-s-3xl cursor-pointer relative group
   ${isActive
    ? `bg-gray-100 text-gray-800 
         before:absolute before:content-[''] before:right-0 before:rounded-full before:bg-transparent before:w-8 before:h-8 before:top-[-32px] before:shadow-[18px_18px_0_3px_#F3F4F6] before:transition-all before:duration-300 before:ease-in-out
         after:absolute after:content-[''] after:right-0 after:rounded-full after:bg-transparent after:w-8 after:h-8 after:bottom-[-32px] after:shadow-[18px_-18px_0_3px_#F3F4F6] after:transition-all after:duration-300 after:ease-in-out`
    : `text-white hover:bg-blue-300/20 `
  }`;

export const Menu = () => {
  const { user } = useAuth();
  const menuUser = ["/", "/borrow-user", "/user-request", "/info"];
  // Lọc menu theo role
  const filteredMenu = user?.account?.roles.some(role => role.name === "ROLE_ADMIN")
    ? MENU_ITEMS.filter(item => item.link !== "/borrow-user" && item.link !== "/user-request")
    : MENU_ITEMS.filter(item => {
      return menuUser.includes(item.link);
    });

  return (
    <motion.div
      className="bg-[#0d5777] absolute top-0 bottom-0 left-0 w-64 h-screen rounded-r-2xl shadow-lg pl-4 select-none"
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="text-white text-3xl font-semibold flex justify-center items-center font-lobster text-center mt-4">
        <BookOpenCheck />
        <span className="ml-2">Thư Viện</span>
      </div>
      <nav className="mt-8 space-y-2">
        {filteredMenu.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={index}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index, duration: 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
            >
              <NavLink
                end
                to={item.link}
                className={({ isActive }) => getNavLinkClass(isActive)}
              >
                <IconComponent className="group-hover:scale-110 transition-transform duration-300" />
                <span className="group-hover:translate-x-1 transition-all duration-300">
                  {item.text}
                </span>
              </NavLink>
            </motion.div>
          );
        })}
      </nav>
    </motion.div>
  );
};
