import React, { useState, useEffect, useRef } from "react";
import { 
  Plus, Trash2, Edit, Gamepad2, Layers, Download, Eye, Upload, X, Check, 
  Megaphone, Users, ShoppingCart, Newspaper, LogOut, LayoutDashboard, 
  Search, TrendingUp, DollarSign, Package, Clock, ShieldCheck, BarChart3,
  ArrowUpRight, ArrowDownRight, Activity, Settings
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, PieChart, Pie, Cell, BarChart, Bar, Legend
} from "recharts";

// --- Types ---
interface Mod {
  _id: string;
  title: string;
  gameName: string;
  category: string;
  downloads: number;
  views: number;
  price: number;
  type: "mod" | "game";
  imageUrl: string;
  version: string;
  description: string;
  downloadUrl: string;
  isFeatured: boolean;
  features: string[];
  installationGuide?: string;
}

interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  avatar: string;
  createdAt: string;
}

interface Order {
  _id: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
  items: any[];
}

interface NewsItem {
  _id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  views: number;
  image: string;
  excerpt: string;
  content: string;
}

interface Stats {
  totalUsers: number;
  totalMods: number;
  totalDownloads: number;
  totalViews: number;
  totalOrders: number;
  totalRevenue: number;
  totalNews: number;
}

// --- Main Component ---
export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboardData, setDashboardData] = useState<{
    stats: Stats | null;
    recentMods: any[];
    recentUsers: any[];
    recentOrders: any[];
  }>({
    stats: null,
    recentMods: [],
    recentUsers: [],
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      setDashboardData({
        stats: data.stats,
        recentMods: data.recentMods || [],
        recentUsers: data.recentUsers || [],
        recentOrders: data.recentOrders || [],
      });
    } catch (error) {
      toast.error("Lỗi khi tải thống kê");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
    toast.success("Đã đăng xuất khỏi hệ thống quản trị");
  };

  const menuItems = [
    { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
    { id: "users", label: "Người dùng", icon: Users },
    { id: "mods", label: "Sản phẩm / MOD", icon: Package },
    { id: "orders", label: "Đơn hàng", icon: ShoppingCart },
    { id: "news", label: "Tin tức", icon: Newspaper },
    { id: "settings", label: "Cài đặt", icon: Settings },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-screen bg-black text-white overflow-hidden"
    >
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col shrink-0">
        <div className="p-6 border-b border-zinc-800 flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl">K</div>
          <div>
            <h1 className="font-black text-lg leading-none">GAME KLAM</h1>
            <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 ${
                activeTab === item.id 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300"
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center space-x-3 p-3 bg-zinc-900/50 rounded-2xl border border-zinc-800 mb-4">
            <img src={user?.avatar} alt="Admin" className="w-10 h-10 rounded-full border border-zinc-700" />
            <div className="overflow-hidden">
              <p className="font-bold text-sm truncate">{user?.username}</p>
              <p className="text-[10px] text-zinc-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white py-3 rounded-xl font-bold transition-all active:scale-95"
          >
            <LogOut size={18} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden bg-zinc-950/30">
        {/* Header */}
        <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/50 backdrop-blur-md shrink-0">
          <h2 className="text-xl font-black text-white capitalize">
            {menuItems.find(i => i.id === activeTab)?.label}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Hệ thống bảo mật</span>
            </div>
            <div className="w-px h-6 bg-zinc-800"></div>
            <p className="text-xs text-zinc-500 font-medium">{new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "overview" && (
                <Overview 
                  stats={dashboardData.stats} 
                  recentUsers={dashboardData.recentUsers}
                  recentOrders={dashboardData.recentOrders}
                  loading={loading} 
                />
              )}
              {activeTab === "users" && <UserManagement />}
              {activeTab === "mods" && <ModManagement />}
              {activeTab === "orders" && <OrderManagement />}
              {activeTab === "news" && <NewsManagement />}
              {activeTab === "settings" && <SettingsManagement />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
}

// --- Sub-Components ---

function Overview({ 
  stats, 
  recentUsers, 
  recentOrders, 
  loading 
}: { 
  stats: Stats | null, 
  recentUsers: any[],
  recentOrders: any[],
  loading: boolean 
}) {
  if (loading || !stats) return <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-pulse">
    {[1,2,3,4].map(i => <div key={i} className="bg-zinc-900 h-32 rounded-3xl border border-zinc-800"></div>)}
  </div>;

  const statCards = [
    { label: "Người dùng", value: stats.totalUsers, icon: Users, color: "text-blue-500", trend: "+12%", trendUp: true },
    { label: "Sản phẩm MOD", value: stats.totalMods, icon: Package, color: "text-purple-500", trend: "+5%", trendUp: true },
    { label: "Lượt tải về", value: stats.totalDownloads.toLocaleString(), icon: Download, color: "text-emerald-500", trend: "+24%", trendUp: true },
    { label: "Doanh thu", value: `${stats.totalRevenue.toLocaleString()}đ`, icon: DollarSign, color: "text-yellow-500", trend: "+18%", trendUp: true },
  ];

  // Mock data for charts
  const activityData = [
    { name: "T2", downloads: 400, revenue: 2400 },
    { name: "T3", downloads: 300, revenue: 1398 },
    { name: "T4", downloads: 200, revenue: 9800 },
    { name: "T5", downloads: 278, revenue: 3908 },
    { name: "T6", downloads: 189, revenue: 4800 },
    { name: "T7", downloads: 239, revenue: 3800 },
    { name: "CN", downloads: 349, revenue: 4300 },
  ];

  const categoryData = [
    { name: "Action", value: 400 },
    { name: "RPG", value: 300 },
    { name: "Strategy", value: 300 },
    { name: "Simulation", value: 200 },
  ];

  const COLORS = ["#3b82f6", "#a855f7", "#10b981", "#f59e0b"];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all group relative overflow-hidden hover:shadow-xl hover:shadow-blue-500/5"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon size={80} />
            </div>
            <div className="flex justify-between items-start relative z-10">
              <div className={`${stat.color} bg-zinc-800/50 p-3 rounded-2xl group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center space-x-1 text-[10px] font-bold px-2 py-1 rounded-full ${stat.trendUp ? "text-emerald-500 bg-emerald-500/10" : "text-red-500 bg-red-500/10"}`}>
                {stat.trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                <span>{stat.trend}</span>
              </div>
            </div>
            <div className="mt-4 relative z-10">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-white mt-1">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Activity Chart */}
        <div className="lg:col-span-2 bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-black flex items-center space-x-2">
                <Activity size={20} className="text-blue-500" />
                <span>Hoạt động hệ thống</span>
              </h3>
              <p className="text-xs text-zinc-500 mt-1">Thống kê lượt tải và doanh thu trong tuần</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase">Lượt tải</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="text-[10px] font-bold text-zinc-400 uppercase">Doanh thu</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "12px" }}
                  itemStyle={{ fontSize: "12px", fontWeight: "bold" }}
                />
                <Area type="monotone" dataKey="downloads" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorDownloads)" />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart / Category Distribution */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <h3 className="text-lg font-black flex items-center space-x-2 mb-8">
            <Layers size={20} className="text-purple-500" />
            <span>Phân bổ danh mục</span>
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-xs font-bold text-zinc-400">{cat.name}</span>
                </div>
                <span className="text-xs font-black text-white">{cat.value} MODs</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black flex items-center space-x-2">
              <TrendingUp size={20} className="text-blue-500" />
              <span>Người dùng mới</span>
            </h3>
          </div>
          <div className="space-y-4">
            {recentUsers.length > 0 ? recentUsers.map((u, i) => (
              <div key={u._id} className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-zinc-800/50">
                <div className="flex items-center space-x-4">
                  <img src={u.avatar} alt="" className="w-10 h-10 rounded-full border border-zinc-700" />
                  <div>
                    <p className="text-sm font-bold">{u.username}</p>
                    <p className="text-[10px] text-zinc-500">{new Date(u.createdAt).toLocaleDateString('vi-VN')}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{u.role}</span>
              </div>
            )) : (
              <p className="text-center text-zinc-500 py-10">Chưa có người dùng mới</p>
            )}
          </div>
        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black flex items-center space-x-2">
              <ShoppingCart size={20} className="text-yellow-500" />
              <span>Đơn hàng mới</span>
            </h3>
          </div>
          <div className="space-y-4">
            {recentOrders.length > 0 ? recentOrders.map((o, i) => (
              <motion.div 
                key={o._id} 
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-zinc-800/50 hover:border-zinc-700 transition-all cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 group-hover:text-blue-500 transition-colors">
                    <DollarSign size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">#{o._id.slice(-6).toUpperCase()}</p>
                    <p className="text-[10px] text-zinc-500">{o.totalAmount.toLocaleString()}đ • {o.status === 'completed' ? 'Hoàn tất' : 'Chờ xử lý'}</p>
                  </div>
                </div>
                <button className="text-[10px] font-bold text-zinc-400 hover:text-white transition-colors">Chi tiết</button>
              </motion.div>
            )) : (
              <p className="text-center text-zinc-500 py-10">Chưa có đơn hàng mới</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      toast.error("Lỗi khi tải danh sách người dùng");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa người dùng này?")) return;
    try {
      await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      toast.success("Đã xóa người dùng");
      fetchUsers();
    } catch (error) {
      toast.error("Lỗi khi xóa");
    }
  };

  const handleUpdateRole = async (id: string, role: string) => {
    try {
      await fetch(`/api/admin/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role })
      });
      toast.success("Đã cập nhật vai trò");
      fetchUsers();
    } catch (error) {
      toast.error("Lỗi khi cập nhật");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm người dùng..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-black/50 text-zinc-500 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800">
              <th className="px-8 py-5">Người dùng</th>
              <th className="px-8 py-5">Email</th>
              <th className="px-8 py-5">Vai trò</th>
              <th className="px-8 py-5">Ngày tham gia</th>
              <th className="px-8 py-5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center space-x-3">
                    <img src={u.avatar} alt="" className="w-8 h-8 rounded-full border border-zinc-700" />
                    <span className="font-bold text-sm">{u.username}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-zinc-400 text-sm">{u.email}</td>
                <td className="px-8 py-5">
                  <select 
                    value={u.role}
                    onChange={(e) => handleUpdateRole(u._id, e.target.value)}
                    className={`text-[10px] font-black px-2 py-1 rounded-full uppercase bg-transparent border border-zinc-800 focus:outline-none ${
                      u.role === "admin" ? "text-red-500" : "text-blue-500"
                    }`}
                  >
                    <option value="user" className="bg-zinc-900">User</option>
                    <option value="admin" className="bg-zinc-900">Admin</option>
                  </select>
                </td>
                <td className="px-8 py-5 text-zinc-500 text-xs">{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                <td className="px-8 py-5 text-right">
                  <button onClick={() => handleDelete(u._id)} className="text-zinc-500 hover:text-red-500 transition-all hover:scale-110 active:scale-90">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ModManagement() {
  const [mods, setMods] = useState<Mod[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    gameName: "",
    category: "Action",
    type: "mod" as "mod" | "game",
    version: "1.0",
    price: 0,
    imageUrl: "",
    downloadUrl: "",
    description: "",
    features: "",
    installationGuide: "",
    isFeatured: false
  });

  useEffect(() => {
    fetchMods();
  }, []);

  const fetchMods = async () => {
    try {
      const res = await fetch("/api/mods");
      const data = await res.json();
      setMods(data);
    } catch (error) {
      toast.error("Lỗi khi tải danh sách MOD");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (mod?: Mod) => {
    if (mod) {
      setEditingId(mod._id);
      setFormData({
        title: mod.title,
        gameName: mod.gameName,
        category: mod.category,
        type: mod.type || "mod",
        version: mod.version,
        price: mod.price,
        imageUrl: mod.imageUrl,
        downloadUrl: mod.downloadUrl,
        description: mod.description,
        features: mod.features.join(", "),
        installationGuide: mod.installationGuide || "",
        isFeatured: mod.isFeatured
      });
    } else {
      setEditingId(null);
      setFormData({
        title: "",
        gameName: "",
        category: "Action",
        type: "mod",
        version: "1.0",
        price: 0,
        imageUrl: "",
        downloadUrl: "",
        description: "",
        features: "",
        installationGuide: "",
        isFeatured: false
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        features: formData.features.split(",").map(f => f.trim()).filter(f => f !== "")
      };
      const url = editingId ? `/api/mods/${editingId}` : "/api/mods";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(editingId ? "Cập nhật thành công" : "Thêm mới thành công");
        setShowModal(false);
        fetchMods();
      }
    } catch (error) {
      toast.error("Lỗi khi lưu");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa MOD này?")) return;
    try {
      await fetch(`/api/mods/${id}`, { method: "DELETE" });
      toast.success("Đã xóa");
      fetchMods();
    } catch (error) {
      toast.error("Lỗi khi xóa");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm sản phẩm..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-sm"
          />
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          <span>Thêm MOD</span>
        </button>
      </div>

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-black/50 text-zinc-500 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800">
                <th className="px-8 py-5">Sản phẩm</th>
                <th className="px-8 py-5">Game</th>
                <th className="px-8 py-5">Giá</th>
                <th className="px-8 py-5">Thống kê</th>
                <th className="px-8 py-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {mods.map((m) => (
                <tr key={m._id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-12 h-8 shrink-0">
                        <img src={m.imageUrl} alt="" className="w-full h-full object-cover rounded-lg border border-zinc-800" />
                        {m.isFeatured && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-zinc-900"></div>
                        )}
                      </div>
                      <span className="font-bold text-sm truncate max-w-[200px]">{m.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-zinc-400 text-sm">{m.gameName}</td>
                  <td className="px-8 py-5 font-bold text-sm">
                    {m.price > 0 ? (
                      <span className="text-blue-500">{m.price.toLocaleString()}đ</span>
                    ) : (
                      <span className="text-emerald-500">Miễn phí</span>
                    )}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-4 text-[10px] text-zinc-500 font-bold">
                      <span className="flex items-center space-x-1 bg-zinc-800/50 px-2 py-1 rounded-lg">
                        <Download size={12} className="text-emerald-500" /> 
                        <span>{m.downloads}</span>
                      </span>
                      <span className="flex items-center space-x-1 bg-zinc-800/50 px-2 py-1 rounded-lg">
                        <Eye size={12} className="text-blue-500" /> 
                        <span>{m.views}</span>
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => handleOpenModal(m)} 
                        className="p-2 bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white rounded-xl transition-all hover:scale-110 active:scale-90"
                        title="Chỉnh sửa"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(m._id)} 
                        className="p-2 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-xl transition-all hover:scale-110 active:scale-90"
                        title="Xóa"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-zinc-900 w-full max-w-2xl rounded-[40px] border border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-8 border-b border-zinc-800 flex justify-between items-center">
                <h2 className="text-2xl font-black">{editingId ? "Cập nhật MOD" : "Thêm MOD mới"}</h2>
                <button onClick={() => setShowModal(false)} className="text-zinc-500 hover:text-white"><X size={24} /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Tiêu đề</label>
                    <input type="text" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Tên Game</label>
                    <input type="text" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.gameName} onChange={e => setFormData({...formData, gameName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Loại sản phẩm</label>
                    <select className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
                      <option value="mod">MOD Game</option>
                      <option value="game">Game Gốc</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Danh mục</label>
                    <select className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                      {formData.type === "mod" ? (
                        <>
                          <option value="Action">Action</option>
                          <option value="RPG">RPG</option>
                          <option value="Strategy">Strategy</option>
                          <option value="Simulation">Simulation</option>
                          <option value="Other">Other</option>
                        </>
                      ) : (
                        <>
                          <option value="Hành Động">Hành Động</option>
                          <option value="Nhập Vai">Nhập Vai</option>
                          <option value="Thể Thao">Thể Thao</option>
                          <option value="Chiến Lược">Chiến Lược</option>
                          <option value="Mô Phỏng">Mô Phỏng</option>
                          <option value="Đua Xe">Đua Xe</option>
                          <option value="Phiêu Lưu">Phiêu Lưu</option>
                          <option value="Giáo Dục">Giáo Dục</option>
                          <option value="Arcade">Arcade</option>
                          <option value="Câu Đố">Câu Đố</option>
                          <option value="Casual">Casual</option>
                          <option value="Đố Vui">Đố Vui</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Giá (VNĐ)</label>
                    <input type="number" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.price} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Phiên bản</label>
                    <input type="text" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.version} onChange={e => setFormData({...formData, version: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">URL Hình ảnh</label>
                    <input type="url" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Mô tả ngắn</label>
                  <textarea required rows={2} className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Tính năng (cách nhau bằng dấu phẩy)</label>
                  <input type="text" className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} placeholder="Hack Map, Antiban, ..." />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Hướng dẫn cài đặt</label>
                  <textarea rows={3} className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.installationGuide} onChange={e => setFormData({...formData, installationGuide: e.target.value})}></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">URL Tải xuống</label>
                  <input type="url" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.downloadUrl} onChange={e => setFormData({...formData, downloadUrl: e.target.value})} />
                </div>
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id="isFeatured" className="w-5 h-5 rounded border-zinc-800 bg-black text-blue-600" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} />
                  <label htmlFor="isFeatured" className="text-sm font-bold text-zinc-400">Đánh dấu là MOD nổi bật</label>
                </div>
                <div className="pt-4 flex space-x-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-zinc-800 py-4 rounded-2xl font-bold hover:bg-zinc-700 transition-all active:scale-95">Hủy</button>
                  <button type="submit" className="flex-1 bg-blue-600 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-95">Lưu thay đổi</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      toast.error("Lỗi khi tải danh sách đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/admin/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      toast.success("Đã cập nhật trạng thái");
      fetchOrders();
    } catch (error) {
      toast.error("Lỗi khi cập nhật");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-black/50 text-zinc-500 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800">
              <th className="px-8 py-5">Đơn hàng</th>
              <th className="px-8 py-5">Khách hàng</th>
              <th className="px-8 py-5">Tổng tiền</th>
              <th className="px-8 py-5">Trạng thái</th>
              <th className="px-8 py-5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {orders.map((o) => (
              <tr key={o._id} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">#{o._id.slice(-6).toUpperCase()}</span>
                    <span className="text-[10px] text-zinc-500">{new Date(o.createdAt).toLocaleString('vi-VN')}</span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{o.customerName}</span>
                    <span className="text-xs text-zinc-500">{o.customerEmail}</span>
                  </div>
                </td>
                <td className="px-8 py-5 font-bold text-sm text-blue-500">{o.totalAmount.toLocaleString()}đ</td>
                <td className="px-8 py-5">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                    o.status === "completed" ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
                  }`}>
                    {o.status === "completed" ? "Thành công" : "Chờ xử lý"}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <select 
                    className="bg-zinc-800 border border-zinc-700 text-[10px] font-bold rounded-lg px-2 py-1 focus:outline-none"
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                  >
                    <option value="pending">Chờ xử lý</option>
                    <option value="completed">Hoàn tất</option>
                    <option value="cancelled">Hủy bỏ</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NewsManagement() {
  const { user } = useAuth();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "Tin tức",
    image: "",
    excerpt: "",
    content: "",
    author: user?.username || "Admin"
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch("/api/admin/news");
      const data = await res.json();
      setNews(data);
    } catch (error) {
      toast.error("Lỗi khi tải danh sách tin tức");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item?: NewsItem) => {
    if (item) {
      setEditingId(item._id);
      setFormData({
        title: item.title,
        category: item.category,
        image: item.image,
        excerpt: item.excerpt,
        content: item.content,
        author: item.author
      });
    } else {
      setEditingId(null);
      setFormData({
        title: "",
        category: "Tin tức",
        image: "",
        excerpt: "",
        content: "",
        author: user?.username || "Admin"
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/admin/news/${editingId}` : "/api/admin/news";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success("Đã lưu bài viết");
        setShowModal(false);
        fetchNews();
      }
    } catch (error) {
      toast.error("Lỗi khi lưu");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa bài viết này?")) return;
    try {
      await fetch(`/api/admin/news/${id}`, { method: "DELETE" });
      toast.success("Đã xóa");
      fetchNews();
    } catch (error) {
      toast.error("Lỗi khi xóa");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input type="text" placeholder="Tìm kiếm bài viết..." className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-sm" />
        </div>
        <button onClick={() => handleOpenModal()} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95">
          <Plus size={20} />
          <span>Viết bài mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {news.map((item) => (
          <div key={item._id} className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden flex group">
            <div className="w-40 shrink-0 overflow-hidden">
              <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-grow space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{item.category}</span>
                <div className="flex space-x-2">
                  <button onClick={() => handleOpenModal(item)} className="text-zinc-500 hover:text-blue-500 transition-all hover:scale-110 active:scale-90"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(item._id)} className="text-zinc-500 hover:text-red-500 transition-all hover:scale-110 active:scale-90"><Trash2 size={16} /></button>
                </div>
              </div>
              <h4 className="font-bold text-sm line-clamp-2">{item.title}</h4>
              <div className="flex items-center space-x-4 text-[10px] text-zinc-500 font-bold">
                <span>{item.date}</span>
                <span className="flex items-center space-x-1"><Eye size={12} /> <span>{item.views}</span></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-zinc-900 w-full max-w-2xl rounded-[40px] border border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-8 border-b border-zinc-800 flex justify-between items-center">
                <h2 className="text-2xl font-black">{editingId ? "Sửa bài viết" : "Viết bài mới"}</h2>
                <button onClick={() => setShowModal(false)} className="text-zinc-500 hover:text-white"><X size={24} /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Tiêu đề bài viết</label>
                  <input type="text" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Danh mục</label>
                    <select className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                      <option value="Tin tức">Tin tức</option>
                      <option value="Hướng dẫn">Hướng dẫn</option>
                      <option value="Sự kiện">Sự kiện</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">URL Hình ảnh</label>
                    <input type="url" required className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Mô tả ngắn (Excerpt)</label>
                  <textarea required rows={2} className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})}></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Nội dung bài viết</label>
                  <textarea required rows={6} className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}></textarea>
                </div>
                <div className="pt-4 flex space-x-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-zinc-800 py-4 rounded-2xl font-bold hover:bg-zinc-700 transition-all active:scale-95">Hủy</button>
                  <button type="submit" className="flex-1 bg-blue-600 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-95">Đăng bài</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SettingsManagement() {
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      setSettings(data);
    } catch (error) {
      toast.error("Lỗi khi tải cài đặt");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (key: string, value: string) => {
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value })
      });
      toast.success(`Đã cập nhật ${key}`);
      fetchSettings();
    } catch (error) {
      toast.error("Lỗi khi cập nhật");
    }
  };

  const settingFields = [
    { key: "siteName", label: "Tên Website", type: "text" },
    { key: "contactEmail", label: "Email liên hệ", type: "email" },
    { key: "messengerUrl", label: "Link Messenger", type: "url" },
    { key: "zaloUrl", label: "Link Zalo", type: "url" },
    { key: "telegramUrl", label: "Link Telegram", type: "url" },
    { key: "footerText", label: "Chân trang (Footer)", type: "textarea" },
  ];

  if (loading) return <div className="animate-pulse space-y-4">
    {[1,2,3,4,5].map(i => <div key={i} className="h-20 bg-zinc-900 rounded-2xl border border-zinc-800"></div>)}
  </div>;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
        <h3 className="text-lg font-black mb-8 flex items-center space-x-2">
          <ShieldCheck className="text-blue-500" size={20} />
          <span>Cấu hình hệ thống</span>
        </h3>
        <div className="space-y-8">
          {settingFields.map((field) => (
            <div key={field.key} className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{field.label}</label>
              <div className="flex space-x-4">
                {field.type === "textarea" ? (
                  <textarea 
                    className="flex-grow bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all text-sm"
                    value={settings[field.key] || ""}
                    onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                    rows={3}
                  />
                ) : (
                  <input 
                    type={field.type}
                    className="flex-grow bg-black border border-zinc-800 rounded-2xl py-3 px-4 focus:border-blue-500 transition-all text-sm"
                    value={settings[field.key] || ""}
                    onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                  />
                )}
                <button 
                  onClick={() => handleUpdate(field.key, settings[field.key])}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold transition-all h-fit self-end"
                >
                  Lưu
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
