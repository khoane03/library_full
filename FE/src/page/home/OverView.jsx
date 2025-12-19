import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer, CartesianGrid } from "recharts";
import { BookOpen, Users, TrendingUp, CheckCircle, ArrowDownUp } from "lucide-react";
import statisticalService from "../../service/statisticalService";

export default function OverView() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalUsers: 0,
    totalBorrows: 0,
    totalRequestBorrowBooks: 0,
    borrowsByMonth: [],
    booksByCategory: [],
  });

  const fetchStatisticalData = async () => {
    try {
      const res = await statisticalService.getStatisticalData();
      console.log(res)
      setStats({
        totalBooks: res?.data?.totalBooks || 0,
        totalUsers: res?.data?.totalAccounts || 0,
        totalBorrows: res?.data?.totalBorrowedBooks || 0,
        totalRequestBorrowBooks: res?.data?.totalRequestBorrowBooks || 0,
        borrowsByMonth: res?.data?.borrowStatResponseList || [],
        booksByCategory: res?.data?.bookCategoryCountResponseList || [],
      });
    } catch (error) {
      console.error("Error fetching statistical data:", error);
    }
  };

  useEffect(() => {
    fetchStatisticalData();
  }, []);

  const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ec4899"];

  const cardData = [
    {
      label: "Tổng số sách",
      value: stats.totalBooks,
      icon: BookOpen,
      gradient: "from-blue-500 to-indigo-600",
      lightBg: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      label: "Tổng tài khoản",
      value: stats.totalUsers,
      icon: Users,
      gradient: "from-emerald-500 to-teal-600",
      lightBg: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      label: "Lượt mượn sách",
      value: stats.totalBorrows || 0,
      icon: TrendingUp,
      gradient: "from-amber-500 to-orange-600",
      lightBg: "bg-amber-50",
      iconColor: "text-amber-600"
    },
    {
      label: "Yêu cầu mượn sách",
      value: stats.totalRequestBorrowBooks || 0,
      icon: ArrowDownUp,
      gradient: "from-pink-500 to-rose-600",
      lightBg: "bg-pink-50",
      iconColor: "text-pink-600"
    },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-700">
            {payload[0].payload.month}
          </p>
          <p className="text-sm text-indigo-600">
            Số lượt mượn: <span className="font-bold">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-4">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Cards tổng quan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cardData.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5, ease: "easeOut" }}
                whileHover={{ y: -5 }}
              >
                {/* Background gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${card.lightBg} p-3 rounded-xl`}>
                      <Icon className={`w-6 h-6 ${card.iconColor}`} />
                    </div>
                    <div className={`bg-gradient-to-br ${card.gradient} w-2 h-2 rounded-full opacity-50`}></div>
                  </div>

                  <p className="text-sm text-gray-600 mb-2 font-medium">{card.label}</p>
                  <p className="text-3xl md:text-4xl font-bold text-gray-800">
                    <CountUp end={card.value} duration={1.5} separator="," />
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Biểu đồ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Biểu đồ cột */}
          <motion.div
            className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl p-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-indigo-600 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-800">Lượt mượn theo tháng</h2>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={stats.borrowsByMonth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                <Bar
                  dataKey="count"
                  fill="url(#colorGradient)"
                  radius={[8, 8, 0, 0]}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Biểu đồ tròn */}
          <motion.div
            className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl p-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-emerald-600 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-800">Phân loại sách</h2>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={stats.booksByCategory}
                  dataKey="totalBooks"
                  nameKey="categoryName"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ categoryName, percent }) => `${categoryName} (${(percent * 100).toFixed(0)}%)`}
                  labelLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
                >
                  {stats.booksByCategory.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      className="hover:opacity-80 transition-opacity cursor-pointer"
                    />
                  ))}
                </Pie>
                <Tooltip />
                
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}