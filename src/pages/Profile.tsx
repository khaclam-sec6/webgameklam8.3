import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.tsx";
import { 
  User, Mail, Calendar, Shield, Download, 
  Lock, Eye, EyeOff, ChevronRight, Zap
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

interface DownloadedMod {
  _id: string;
  title: string;
  gameName: string;
  imageUrl: string;
  author: { username: string };
  downloads: number;
}

interface UserProfile {
  username: string;
  email: string;
  avatar: string;
  role: string;
  createdAt: string;
  downloadedMods: DownloadedMod[];
}

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/users/profile");
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchProfile();
  }, [user]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Mật khẩu mới không khớp");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/users/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        }),
      });

      if (res.ok) {
        toast.success("Đổi mật khẩu thành công");
        setShowPasswordForm(false);
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        const data = await res.json();
        toast.error(data.message || "Không thể đổi mật khẩu");
      }
    } catch (error) {
      toast.error("Lỗi hệ thống");
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return <div className="text-center py-20 text-white">Vui lòng đăng nhập để xem trang cá nhân</div>;
  if (loading) return <div className="min-h-screen flex items-center justify-center text-blue-500">Loading...</div>;
  if (!profile) return <div className="text-center py-20 text-white">Không tìm thấy thông tin người dùng</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: User Info Card */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800"
          >
            <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img 
                    src={profile.avatar} 
                    alt={profile.username} 
                    className="w-24 h-24 rounded-2xl object-cover border-4 border-zinc-900 shadow-xl"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-zinc-900"></div>
                </div>
              </div>
            </div>
            
            <div className="pt-16 pb-8 px-8 text-center space-y-4">
              <div>
                <h1 className="text-2xl font-black text-white">{profile.username}</h1>
                <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">{profile.role}</p>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex items-center space-x-3 text-gray-400 text-sm bg-black/20 p-3 rounded-xl">
                  <Mail size={16} className="text-blue-500" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400 text-sm bg-black/20 p-3 rounded-xl">
                  <Calendar size={16} className="text-blue-500" />
                  <span>Tham gia: {new Date(profile.createdAt).toLocaleDateString("vi-VN")}</span>
                </div>
              </div>

              <button 
                onClick={() => setShowPasswordForm(!showPasswordForm)}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2"
              >
                <Lock size={18} />
                <span>Đổi mật khẩu</span>
              </button>
            </div>
          </motion.div>

          {/* Password Change Form */}
          {showPasswordForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 space-y-4"
            >
              <h3 className="text-lg font-bold text-white">Đổi mật khẩu</h3>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mật khẩu hiện tại</label>
                  <div className="relative">
                    <input 
                      type={showCurrent ? "text" : "password"}
                      required
                      className="w-full bg-black/30 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mật khẩu mới</label>
                  <div className="relative">
                    <input 
                      type={showNew ? "text" : "password"}
                      required
                      className="w-full bg-black/30 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Xác nhận mật khẩu mới</label>
                  <input 
                    type="password"
                    required
                    className="w-full bg-black/30 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  />
                </div>

                <div className="flex space-x-3">
                  <button 
                    type="button"
                    onClick={() => setShowPasswordForm(false)}
                    className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-bold transition-all"
                  >
                    Hủy
                  </button>
                  <button 
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all disabled:opacity-50"
                  >
                    {submitting ? "Đang lưu..." : "Lưu thay đổi"}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </div>

        {/* Right: Download History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-white flex items-center space-x-3">
              <Download size={24} className="text-blue-500" />
              <span>Lịch sử tải MOD ({profile.downloadedMods.length})</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {profile.downloadedMods.length > 0 ? (
              profile.downloadedMods.map((mod) => (
                <motion.div 
                  key={mod._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-zinc-900 p-4 rounded-3xl border border-zinc-800 flex items-center space-x-4 group hover:border-blue-500/50 transition-all"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                    <img 
                      src={mod.imageUrl} 
                      alt={mod.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{mod.gameName}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{mod.title}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1 text-gray-500 text-xs">
                        <User size={12} />
                        <span>{mod.author.username}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500 text-xs">
                        <Zap size={12} />
                        <span>{mod.downloads.toLocaleString()} lượt tải</span>
                      </div>
                    </div>
                  </div>
                  <Link 
                    to={`/mods/${mod._id}`}
                    className="bg-zinc-800 hover:bg-blue-600 text-white p-3 rounded-xl transition-all"
                  >
                    <ChevronRight size={20} />
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
                <Download size={48} className="mx-auto text-zinc-800 mb-4" />
                <p className="text-gray-500">Bạn chưa tải bản MOD nào.</p>
                <Link to="/mods" className="text-blue-500 font-bold hover:underline mt-2 inline-block">Khám phá ngay</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
