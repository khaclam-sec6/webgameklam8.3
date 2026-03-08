import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Download, Eye, Star, Filter, ArrowUpDown, ShoppingCart, Gamepad2 } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";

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
  platform: "Android" | "iOS";
  createdAt: string;
}

export default function Mods() {
  const [mods, setMods] = useState<Mod[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  
  const category = searchParams.get("category") || "Tất cả";
  const sort = searchParams.get("sort") || "latest";
  const search = searchParams.get("search") || "";
  const type = searchParams.get("type") || "mod";

  const [searchTerm, setSearchTerm] = useState(search);

  useEffect(() => {
    setSearchTerm(search);
  }, [search]);

  useEffect(() => {
    const fetchMods = async () => {
      setLoading(true);
      try {
        let url = "/api/mods";
        const params = new URLSearchParams();
        if (category && category !== "Tất cả") params.append("category", category);
        if (search) params.append("search", search);
        if (sort) params.append("sort", sort);
        if (type) params.append("type", type);
        const platform = searchParams.get("platform");
        if (platform) params.append("platform", platform);
        const date = searchParams.get("date");
        if (date) params.append("date", date);
        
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

    fetchMods();
  }, [category, search, sort, searchParams.get("platform"), searchParams.get("date")]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchTerm) {
      newParams.set("search", searchTerm);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  const handleFilter = (cat: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat === "Tất cả") {
      newParams.delete("category");
    } else {
      newParams.set("category", cat);
    }
    setSearchParams(newParams);
  };

  const handleSort = (s: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sort", s);
    setSearchParams(newParams);
  };

  const getTitle = () => {
    switch (type) {
      case "game": return "Kho Game Hay";
      default: return "Kho MOD Game";
    }
  };

  const getSubtitle = () => {
    switch (type) {
      case "game": return "Tải những tựa game hấp dẫn nhất hoàn toàn miễn phí";
      default: return "Khám phá tất cả các bản MOD chất lượng nhất";
    }
  };

  const getFilterCategories = () => {
    if (type === "game") {
      return ["Tất cả", "Hành Động", "Nhập Vai", "Thể Thao", "Chiến Lược", "Mô Phỏng", "Đua Xe", "Phiêu Lưu", "Giáo Dục", "Arcade", "Câu Đố", "Casual", "Đố Vui"];
    }
    return ["Tất cả", "Action", "RPG", "Strategy", "Simulation"];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">{getTitle()}</h1>
          <p className="text-gray-500">{getSubtitle()}</p>
        </div>
        
        <form onSubmit={handleSearch} className="relative w-full md:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên game..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      </div>

      {/* Filters & Sorting */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 thin-scrollbar">
          <Filter size={18} className="text-blue-500 mr-2 shrink-0" />
          {getFilterCategories().map((cat) => (
            <button 
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95 ${
                category === cat
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "bg-zinc-800 text-gray-400 hover:bg-zinc-700"
              }`}
            >
              {cat}
            </button>
          ))}
          <select 
            className="bg-zinc-800 text-gray-300 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
            value={searchParams.get("platform") || ""}
            onChange={(e) => {
              const params = new URLSearchParams(searchParams);
              if (e.target.value) params.set("platform", e.target.value);
              else params.delete("platform");
              setSearchParams(params);
            }}
          >
            <option value="">Tất cả nền tảng</option>
            <option value="Android">Android</option>
            <option value="iOS">iOS</option>
          </select>
          <select 
            className="bg-zinc-800 text-gray-300 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
            value={searchParams.get("date") || ""}
            onChange={(e) => {
              const params = new URLSearchParams(searchParams);
              if (e.target.value) params.set("date", e.target.value);
              else params.delete("date");
              setSearchParams(params);
            }}
          >
            <option value="">Thời gian</option>
            <option value="newest">Mới nhất</option>
            <option value="oldest">Cũ nhất</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <ArrowUpDown size={18} className="text-blue-500 mr-2" />
          <select 
            value={sort}
            onChange={(e) => handleSort(e.target.value)}
            className="bg-zinc-800 border border-zinc-700 text-gray-300 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
          >
            <option value="latest">Mới nhất</option>
            <option value="downloads">Tải nhiều nhất</option>
            <option value="views">Xem nhiều nhất</option>
            <option value="price_asc">Giá: Thấp đến Cao</option>
            <option value="price_desc">Giá: Cao đến Thấp</option>
            <option value="oldest">Cũ nhất</option>
          </select>
        </div>
      </div>

      {/* Mod Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {loading ? (
          Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-zinc-900 rounded-3xl h-80 animate-pulse border border-zinc-800"></div>
          ))
        ) : mods.length > 0 ? (
          mods.map((mod, index) => (
            <motion.div 
              key={mod._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group flex flex-col card-hover-effect"
            >
              <Link to={`/mods/${mod._id}`} className="flex flex-col h-full">
                <div className="relative aspect-video m-3 overflow-hidden rounded-2xl">
                  <img 
                    src={mod.imageUrl} 
                    alt={mod.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                      {mod.category}
                    </span>
                  </div>
                </div>
                <div className="px-4 pb-4 space-y-3 flex-grow flex flex-col">
                  <h3 className="font-bold text-lg line-clamp-2 group-hover:text-blue-400 transition-colors text-white">{mod.title}</h3>
                  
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
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="bg-zinc-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-gray-600">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-400">Không tìm thấy MOD nào</h3>
            <p className="text-gray-600">Hãy thử tìm kiếm với từ khóa khác.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
