import React from "react";
import { Newspaper, Calendar, User, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { newsItems } from "../constants/newsData.ts";

export default function News() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-12"
    >
      <Helmet>
        <title>Tin tức MOD Game - MOD KLAM</title>
        <meta name="description" content="Cập nhật tin tức mới nhất về thế giới MOD game, hướng dẫn và các bản MOD hot nhất tại MOD KLAM." />
      </Helmet>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-white">Tin tức & Sự kiện</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Cập nhật những thông tin mới nhất về các bản MOD, xu hướng game và hướng dẫn hữu ích từ cộng đồng KLAM.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsItems.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group flex flex-col card-hover-effect"
          >
            <div className="aspect-video overflow-hidden relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4 flex-grow flex flex-col">
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span className="flex items-center space-x-1">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <User size={14} />
                  <span>{item.author}</span>
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">{item.title}</h3>
              <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed flex-grow">{item.excerpt}</p>
              <Link to={`/news/${item.id}`} className="flex items-center space-x-2 text-blue-500 font-bold text-sm hover:text-blue-400 transition-colors pt-2 group/link">
                <span>Đọc thêm</span>
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>


      {/* Newsletter */}
      <div className="bg-blue-600 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-black text-white">Đăng ký nhận tin</h2>
            <p className="text-blue-100">Nhận thông báo về các bản MOD mới nhất qua email của bạn.</p>
          </div>
          <form className="w-full md:max-w-md flex gap-2">
            <input 
              type="email" 
              placeholder="Email của bạn..." 
              className="flex-grow bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all"
            />
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:bg-blue-50 transition-all shadow-xl shadow-black/10 active:scale-95">GỬI</button>
          </form>
        </div>
        <div className="absolute top-0 right-0 w-64 h-full bg-white/10 skew-x-[-45deg] translate-x-32"></div>
      </div>
    </motion.div>
  );
}
