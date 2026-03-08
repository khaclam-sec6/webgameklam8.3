import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { useCart } from "../context/CartContext.tsx";
import { Ghost, User, LogOut, LayoutDashboard, Menu, X, ChevronDown, Search, Newspaper, Mail, ShoppingCart } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const categories = [
    {
      title: "Thể loại",
      items: [
        { name: "Hành động", path: "/mods?category=Action" },
        { name: "Nhập vai", path: "/mods?category=RPG" },
        { name: "Chiến thuật", path: "/mods?category=Strategy" },
        { name: "Mô phỏng", path: "/mods?category=Simulation" },
      ]
    },
    {
      title: "Tính năng MOD",
      items: [
        { name: "Vô hạn tiền", path: "/mods?feature=Money" },
        { name: "Mở khóa tất cả", path: "/mods?feature=Unlocked" },
        { name: "Menu MOD", path: "/mods?feature=Menu" },
        { name: "Bất tử", path: "/mods?feature=GodMode" },
      ]
    },
    {
      title: "Nền tảng",
      items: [
        { name: "Android (APK)", path: "/mods?platform=Android" },
        { name: "iOS (IPA)", path: "/mods?platform=iOS" },
        { name: "PC (Windows)", path: "/mods?platform=PC" },
      ]
    },
    {
      title: "Game nổi bật",
      items: [
        { name: "GTA V", path: "/mods?search=GTA" },
        { name: "Minecraft", path: "/mods?search=Minecraft" },
        { name: "Free Fire", path: "/mods?search=FreeFire" },
        { name: "Roblox", path: "/mods?search=Roblox" },
      ]
    }
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/mods?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-black/80 backdrop-blur-md border-b border-blue-900/30 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group shrink-0">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
              <Ghost className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white inline-block">
              GAME <span className="text-blue-500">KLAM</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4 flex-nowrap ml-4">
            <Link to="/" className="text-sm text-gray-300 hover:text-blue-400 transition-colors font-bold whitespace-nowrap uppercase tracking-wider">Trang chủ</Link>
            <span className="text-zinc-800">|</span>
            
            {/* Games Link */}
            <Link 
              to="/mods?type=game"
              className="flex items-center space-x-1 text-sm font-bold uppercase tracking-wider transition-colors whitespace-nowrap text-gray-300 hover:text-green-500"
            >
              <span>GAMES</span>
            </Link>
            <span className="text-zinc-800">|</span>
            
            {/* Category Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className={`flex items-center space-x-1 text-sm transition-colors font-bold whitespace-nowrap uppercase tracking-wider ${isCategoryOpen ? 'text-blue-400' : 'text-gray-300 hover:text-blue-400'}`}
              >
                <span>MODs</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-[600px] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 z-50 grid grid-cols-4 gap-6"
                  >
                    {categories.map((section) => (
                      <div key={section.title} className="space-y-3">
                        <h4 className="text-blue-500 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800 pb-2">
                          {section.title}
                        </h4>
                        <div className="space-y-1">
                          {section.items.map((item) => (
                            <Link 
                              key={item.path}
                              to={item.path}
                              className="block text-sm text-gray-400 hover:text-white transition-colors py-1"
                              onClick={() => setIsCategoryOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <span className="text-zinc-800">|</span>

            <Link to="/news" className="text-sm text-gray-300 hover:text-blue-400 transition-colors font-bold whitespace-nowrap uppercase tracking-wider">Tin tức</Link>
            <span className="text-zinc-800">|</span>
            <Link to="/contact" className="text-sm text-gray-300 hover:text-blue-400 transition-colors font-bold whitespace-nowrap uppercase tracking-wider">Liên hệ</Link>
            <span className="text-zinc-800">|</span>
          </div>

          {/* Search Bar Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative max-w-[200px] xl:max-w-xs w-full mx-2 xl:mx-4">
            <input 
              type="text" 
              placeholder="Tìm kiếm MOD..." 
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-1.5 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-blue-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-3 text-gray-500 hover:text-blue-500">
              <Search size={18} />
            </button>
          </form>

          <div className="hidden md:flex items-center space-x-2 xl:space-x-4 shrink-0">
            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-blue-400 transition-all hover:scale-110 active:scale-95" title="Giỏ hàng">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {totalItems}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-2 xl:space-x-4">
                {user.role === "admin" && (
                  <Link to="/admin" className="p-2 text-gray-300 hover:text-blue-400 transition-all hover:scale-110 active:scale-95" title="Dashboard">
                    <LayoutDashboard size={20} />
                  </Link>
                )}
                <Link to="/profile" className="flex items-center space-x-2 bg-blue-900/20 px-2 py-1.5 xl:px-3 rounded-full border border-blue-500/30 hover:bg-blue-900/40 transition-all hover:scale-105 active:scale-95">
                  <img src={user.avatar} alt={user.username} className="w-6 h-6 rounded-full" />
                  <span className="text-xs xl:text-sm font-bold text-blue-400 whitespace-nowrap uppercase tracking-wider">{user.username}</span>
                </Link>
                <button 
                  onClick={() => logout()}
                  className="p-2 text-gray-400 hover:text-red-400 transition-all hover:scale-110 active:scale-95"
                  title="Đăng xuất"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 xl:space-x-4">
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors text-xs xl:text-sm font-bold whitespace-nowrap hover:scale-105 active:scale-95 uppercase tracking-wider">Đăng nhập</Link>
                <Link to="/register" className="btn-primary !px-5 !py-2 !text-sm !font-bold !uppercase !tracking-wider">
                  Đăng ký
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center space-x-4 md:hidden">
            <button className="text-gray-300" onClick={() => setIsOpen(!isOpen)}>
              <Search size={24} />
            </button>
            <button className="text-gray-300" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-blue-900/30 overflow-y-auto max-h-[calc(100vh-64px)]"
          >
            <div className="px-4 py-6 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative">
                <input 
                  type="text" 
                  placeholder="Tìm kiếm MOD..." 
                  className="w-full bg-black border border-zinc-800 rounded-xl py-2 pl-4 pr-10 text-white focus:outline-none focus:border-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                  <Search size={20} />
                </button>
              </form>

              <Link to="/" className="block text-gray-300 hover:text-blue-400 font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Trang chủ</Link>
              
              <Link to="/mods?type=game" className="block text-gray-300 hover:text-green-400 font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>GAMES</Link>

              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">MODs</p>
                <div className="space-y-4">
                  {categories.map((section) => (
                    <div key={section.title} className="space-y-2">
                      <p className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">{section.title}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {section.items.map((item) => (
                          <Link 
                            key={item.path}
                            to={item.path}
                            className="text-sm text-gray-400 hover:text-blue-400 py-1"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/news" className="block text-gray-300 hover:text-blue-400 font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Tin tức</Link>
              <Link to="/contact" className="block text-gray-300 hover:text-blue-400 font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Liên hệ</Link>
              
              <Link to="/cart" className="flex items-center space-x-3 font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400" onClick={() => setIsOpen(false)}>
                <div className="relative">
                  <ShoppingCart size={24} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span>Giỏ hàng</span>
              </Link>

              <hr className="border-zinc-800" />
              {user ? (
                <>
                  <Link to="/profile" className="flex items-center space-x-3 text-blue-400" onClick={() => setIsOpen(false)}>
                    <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-full" />
                    <span className="font-medium">{user.username}</span>
                  </Link>
                  {user.role === "admin" && (
                    <Link to="/admin" className="block text-gray-300" onClick={() => setIsOpen(false)}>Quản trị</Link>
                  )}
                  <button onClick={() => { logout(); setIsOpen(false); }} className="block text-red-400">Đăng xuất</button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/login" className="text-center py-2 border border-zinc-700 rounded-lg text-gray-300" onClick={() => setIsOpen(false)}>Đăng nhập</Link>
                  <Link to="/register" className="text-center py-2 bg-blue-600 rounded-lg text-white font-bold" onClick={() => setIsOpen(false)}>Đăng ký</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
