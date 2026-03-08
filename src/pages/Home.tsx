import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Download, Eye, Star, Zap, ShoppingCart, Shield, Rocket, Users, Trophy, Gamepad2, Sword, Ghost, Dices, Target, Joystick, CreditCard, BookOpen, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Helmet } from "react-helmet-async";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

interface Mod {
  _id: string;
  title: string;
  description: string;
  gameName: string;
  version: string;
  imageUrl: string;
  downloads: number;
  views: number;
  category: string;
  isFeatured: boolean;
  price: number;
}

export default function Home() {
  const [mods, setMods] = useState<Mod[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchMods = async () => {
      setLoading(true);
      try {
        let url = "/api/mods";
        const params = new URLSearchParams();
        if (category) params.append("category", category);
        if (searchTerm) params.append("search", searchTerm);
        
        if (params.toString()) url += `?${params.toString()}`;
        
        const res = await fetch(url);
        const data = await res.json();
        setMods(data);
      } catch (error) {
        console.error("Error fetching mods:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchMods, 300);
    return () => clearTimeout(debounce);
  }, [category, searchTerm]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen pb-20"
    >
      <Helmet>
        <title>MOD KLAM - Tải MOD Game Android, iOS Miễn Phí & An Toàn</title>
        <meta name="description" content="MOD KLAM cung cấp hàng ngàn bản MOD game chất lượng cao, an toàn và được kiểm duyệt. Tải game mod apk, ios mod mới nhất 2026." />
        <meta property="og:title" content="MOD KLAM - Nền tảng chia sẻ MOD game hàng đầu" />
        <meta property="og:description" content="Tải MOD game miễn phí, an toàn và chất lượng cao tại MOD KLAM. Cộng đồng game thủ lớn nhất Việt Nam." />
        <link rel="canonical" href="https://ais-dev-y34g4eqp5geznsr5axgrto-541724540069.asia-southeast1.run.app" />
      </Helmet>

      {/* Background Decorations */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-emerald-600/10 rounded-full blur-[80px]"></div>

        {/* Gaming Stickers / Floating Icons */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[5%] text-blue-500/20 hidden lg:block"
        >
          <Gamepad2 size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[40%] right-[5%] text-violet-500/20 hidden lg:block"
        >
          <Sword size={100} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[20%] left-[10%] text-emerald-500/20 hidden lg:block"
        >
          <Ghost size={110} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[10%] right-[15%] text-rose-500/20 hidden lg:block"
        >
          <Target size={130} />
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[60%] left-[40%] text-yellow-500/10 hidden lg:block"
        >
          <Joystick size={200} />
        </motion.div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        {!category && !searchTerm && (
          <section className="relative pt-10 pb-20 overflow-hidden border-b border-white/5">
            <div className="container mx-auto px-4 flex flex-col items-center text-center space-y-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  borderColor: ["rgba(59, 130, 246, 0.5)", "rgba(239, 68, 68, 0.5)", "rgba(168, 85, 247, 0.5)", "rgba(234, 179, 8, 0.5)", "rgba(59, 130, 246, 0.5)"],
                }}
                transition={{
                  borderColor: { duration: 4, repeat: Infinity, ease: "linear" }
                }}
                className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest shadow-xl"
              >
                <motion.div
                  animate={{ 
                    color: ["#60A5FA", "#F87171", "#C084FC", "#FACC15", "#60A5FA"],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="flex items-center space-x-2"
                >
                  <Zap size={16} className="animate-bounce" />
                  <span>Phiên bản 2026 mới nhất</span>
                </motion.div>
              </motion.div>

              <div className="relative">
                {/* Gaming Stickers */}
                <motion.div 
                  initial={{ opacity: 0, x: -100, rotate: -20 }}
                  animate={{ opacity: 1, x: 0, rotate: -12 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
                  className="absolute -left-48 top-10 p-4 bg-white rounded-3xl shadow-2xl border-4 border-blue-500 hidden xl:block z-20"
                >
                  <Gamepad2 size={48} className="text-blue-600" />
                  <div className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">HOT</div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: 100, rotate: 20 }}
                  animate={{ opacity: 1, x: 0, rotate: 12 }}
                  transition={{ type: "spring", stiffness: 100, delay: 1 }}
                  className="absolute -right-48 bottom-10 p-4 bg-white rounded-3xl shadow-2xl border-4 border-emerald-500 hidden xl:block z-20"
                >
                  <Trophy size={48} className="text-emerald-600" />
                  <div className="absolute -top-2 -left-2 bg-yellow-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">TOP</div>
                </motion.div>

                {/* Blurred Gaming Backgrounds */}
                <img 
                  src="https://picsum.photos/seed/gaming1/600/400?blur=10" 
                  alt="Gaming background" 
                  className="absolute -left-64 top-0 w-64 h-64 object-cover rounded-full opacity-20 blur-2xl hidden lg:block"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://picsum.photos/seed/gaming2/600/400?blur=10" 
                  alt="Gaming background" 
                  className="absolute -right-64 top-0 w-64 h-64 object-cover rounded-full opacity-20 blur-2xl hidden lg:block"
                  referrerPolicy="no-referrer"
                />

                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02, rotate: -1 }}
                  transition={{ delay: 0.1, duration: 0.8 }}
                  className="text-6xl md:text-9xl font-display tracking-tight leading-[1.1] uppercase cursor-default"
                >
                  NÂNG TẦM <br />
                  <span className="text-gradient-vibrant font-display">TRẢI NGHIỆM</span> <br />
                  GAMING
                </motion.h1>
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute -top-10 -left-10 hidden lg:block text-blue-500/30"
                >
                  <Rocket size={80} />
                </motion.div>
                <motion.div 
                  animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  className="absolute -bottom-10 -right-10 hidden lg:block text-violet-500/30"
                >
                  <Trophy size={80} />
                </motion.div>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="max-w-2xl text-gray-400 text-lg md:text-2xl font-tech leading-relaxed"
              >
                Khám phá <span className="text-blue-400 font-bold">hàng ngàn</span> bản MOD game <span className="text-rose-400 font-bold">chất lượng cao</span>, an toàn và được kiểm duyệt kỹ lưỡng bởi cộng đồng MOD KLAM.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap justify-center gap-6"
              >
                <Link to="/register" className="group relative px-8 py-4 bg-blue-600 rounded-2xl font-tech font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(37,99,235,0.6)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="relative z-10">THAM GIA NGAY</span>
                </Link>
                <a href="#mods" className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl font-tech font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
                  KHÁM PHÁ MOD
                </a>
              </motion.div>

              {/* Featured Highlight */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 p-6 bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-3xl border border-zinc-700 shadow-2xl flex items-center gap-6 max-w-lg w-full"
              >
                <div className="p-4 bg-blue-500/20 rounded-2xl text-blue-400">
                  <Shield size={32} />
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-display text-white">BẢO MẬT TUYỆT ĐỐI</h4>
                  <p className="text-gray-400 font-tech text-sm">Tất cả bản MOD đều được quét virus và kiểm duyệt thủ công.</p>
                </div>
              </motion.div>

              {/* Stats Section */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 w-full max-w-4xl"
              >
                {[
                  { label: "Người dùng", value: "1000+", icon: Users, color: "text-blue-400" },
                  { label: "Bản MOD", value: "50+", icon: Zap, color: "text-yellow-400" },
                  { label: "Lượt tải", value: "2K+", icon: Download, color: "text-emerald-400" },
                  { label: "An toàn", value: "100%", icon: Shield, color: "text-violet-400" },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col items-center space-y-1">
                    <stat.icon className={`${stat.color} mb-2`} size={24} />
                    <span className="text-4xl font-display">{stat.value}</span>
                    <span className="text-gray-500 text-xs uppercase tracking-widest font-tech font-bold">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Main Content Area */}
        <div className="bg-zinc-950/50 py-20">
          <div className="container mx-auto px-4 space-y-12">
          {/* How to Buy & Use Guide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 rounded-[40px] border border-zinc-800/50 p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter">
                  Quy trình <span className="text-blue-500">Mua & Sử dụng</span>
                </h2>
                <p className="text-zinc-500 max-w-md">
                  Chỉ với 4 bước đơn giản để sở hữu và trải nghiệm những bản MOD chất lượng nhất từ MOD KLAM.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full lg:w-auto">
                {[
                  { step: "01", title: "Chọn MOD", icon: Search, color: "bg-blue-500/10 text-blue-500" },
                  { step: "02", title: "Thanh toán", icon: CreditCard, color: "bg-emerald-500/10 text-emerald-500" },
                  { step: "03", title: "Tải về", icon: Download, color: "bg-yellow-500/10 text-yellow-500" },
                  { step: "04", title: "Cài đặt", icon: BookOpen, color: "bg-violet-500/10 text-violet-500" },
                ].map((item, i) => (
                  <div key={i} className="relative group">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col items-center text-center space-y-3 hover:border-blue-500/50 transition-all hover:-translate-y-1">
                      <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center`}>
                        <item.icon size={24} />
                      </div>
                      <div>
                        <span className="text-[10px] font-black opacity-30 block uppercase tracking-widest">{item.step}</span>
                        <h3 className="font-bold text-sm">{item.title}</h3>
                      </div>
                    </div>
                    {i < 3 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10 text-zinc-800">
                        <ChevronRight size={20} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Search & Filter */}
          <div id="mods" className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative w-full lg:max-w-xl group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition duration-1000"></div>
              <div className="relative flex items-center bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                <Search className="ml-6 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={24} />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm MOD, tên game hoặc tính năng..." 
                  className="w-full bg-transparent py-6 px-4 focus:outline-none text-white text-lg font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 overflow-x-auto pb-4 lg:pb-0 w-full lg:w-auto no-scrollbar snap-x snap-mandatory scroll-smooth overscroll-behavior-x-contain px-4 lg:px-0">
              {["Tất cả", "Action", "RPG", "Strategy", "Simulation", "Sports"].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => {
                    if (cat === "Tất cả") setSearchParams({});
                    else setSearchParams({ category: cat });
                  }}
                  className={`px-6 py-3 rounded-2xl text-sm font-tech font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95 border snap-start ${
                    (category?.toLowerCase() === cat.toLowerCase() || (!category && cat === "Tất cả"))
                    ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]"
                    : "bg-zinc-900/50 backdrop-blur-md border-zinc-800 text-gray-400 hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Online Games Section */}
          <div className="container mx-auto px-4 py-20">
            <div className="flex items-center justify-between mb-10">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl font-black tracking-tighter text-white"
              >
                Chơi Game <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600"
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: "200% 200%" }}
                >Trực Tuyến</motion.span>
              </motion.h2>
              <Link to="/mods?type=game" className="flex items-center space-x-2 text-green-500 hover:text-green-400 font-bold uppercase tracking-wider">
                <span>Xem tất cả</span>
                <ChevronRight size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                { name: "Chibi Warrior", icon: "⚔️" },
                { name: "Ninja Chibi", icon: "🥷" },
                { name: "Soccer Chibi", icon: "⚽" },
                { name: "Tennis Chibi", icon: "🎾" },
                { name: "Kart Chibi", icon: "🏎️" },
                { name: "Jump Chibi", icon: "🆙" },
              ].map((game, i) => (
                <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col items-center text-center space-y-4 hover:border-green-500/50 transition-all hover:-translate-y-2 group">
                  <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                    {game.icon}
                  </div>
                  <h3 className="font-bold text-sm text-white">{game.name}</h3>
                  <Link 
                    to={`/play/${encodeURIComponent(game.name)}`}
                    className="w-full py-2 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors text-center"
                  >
                    Chơi ngay
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Mod Grid */}
          <div className="flex overflow-x-auto space-x-6 pb-6 thin-scrollbar snap-x snap-mandatory">
            <AnimatePresence mode="popLayout">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="min-w-[280px] bg-zinc-900/50 rounded-3xl h-[380px] animate-pulse border border-zinc-800/50"></div>
                ))
              ) : mods.length > 0 ? (
                mods.map((mod, index) => (
                  <motion.div 
                    key={mod._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    className="min-w-[280px] snap-start group relative bg-zinc-900/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/5 hover:border-blue-500/50 transition-all duration-500 flex flex-col h-full hover:shadow-[0_0_50px_-12px_rgba(37,99,235,0.3)]"
                  >
                    <Link to={`/mods/${mod._id}`} className="flex flex-col h-full">
                      <div className="relative aspect-video m-3 overflow-hidden rounded-2xl">
                        <img 
                          src={mod.imageUrl} 
                          alt={mod.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                            {mod.category}
                          </span>
                        </div>
                      </div>

                      <div className="px-4 pb-4 space-y-3 flex-grow flex flex-col">
                        <h3 className="text-white font-bold text-lg leading-tight line-clamp-2 group-hover:text-blue-400 transition-colors">{mod.title}</h3>
                        
                        <div className="mt-auto pt-4 flex items-center justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                          <div className="flex items-center space-x-1">
                            <Download size={12} />
                            <span>Varies</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Gamepad2 size={12} />
                            <span>Android 8.0 trở lên</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full py-32 text-center space-y-6"
                >
                  <div className="bg-zinc-900/50 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto text-gray-700 border border-zinc-800">
                    <Search size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-display text-white">KHÔNG TÌM THẤY KẾT QUẢ</h3>
                    <p className="text-gray-500 max-w-md mx-auto font-tech">Chúng tôi không tìm thấy bản MOD nào phù hợp với yêu cầu của bạn. Hãy thử từ khóa khác!</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </div>
    </motion.div>
  );
}
