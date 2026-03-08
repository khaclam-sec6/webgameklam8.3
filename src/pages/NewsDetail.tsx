import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, User, ArrowLeft, Tag, Share2, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { newsItems } from "../constants/newsData.ts";

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const news = newsItems.find((item) => item.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!news) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Tin tức không tồn tại</h2>
        <Link to="/news" className="text-blue-500 hover:underline">Quay lại danh sách tin tức</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <Helmet>
        <title>{`${news.title} - MOD KLAM`}</title>
        <meta name="description" content={news.excerpt} />
      </Helmet>

      <Link to="/news" className="inline-flex items-center text-gray-400 hover:text-blue-500 transition-colors group">
        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        <span>Quay lại tin tức</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="bg-blue-600/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {news.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
            {news.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 border-b border-zinc-800 pb-6">
            <div className="flex items-center space-x-2">
              <Calendar size={16} className="text-blue-500" />
              <span>{news.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <User size={16} className="text-blue-500" />
              <span>Đăng bởi: <span className="text-white font-medium">{news.author}</span></span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageSquare size={16} className="text-blue-500" />
              <span>12 bình luận</span>
            </div>
          </div>
        </div>

        <div className="aspect-video rounded-[32px] overflow-hidden border border-zinc-800 shadow-2xl">
          <img 
            src={news.image} 
            alt={news.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 pt-4">
          <div className="lg:col-span-3 space-y-8">
            <div 
              className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-lg
                prose-headings:text-white prose-headings:font-black prose-h3:text-2xl prose-h3:mt-8
                prose-p:mb-6 prose-li:mb-2 prose-strong:text-blue-400 prose-ul:list-disc prose-ol:list-decimal"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />
            
            <div className="flex flex-wrap gap-2 pt-8 border-t border-zinc-800">
              <div className="flex items-center space-x-2 mr-4 text-gray-400">
                <Tag size={16} />
                <span className="text-sm font-bold uppercase tracking-wider">Tags:</span>
              </div>
              {["Gaming", "MOD", "PC", "Update", news.category].map(tag => (
                <span key={tag} className="bg-zinc-900 border border-zinc-800 text-gray-400 text-xs px-3 py-1 rounded-lg hover:border-blue-500 hover:text-blue-400 cursor-pointer transition-all">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 space-y-4">
              <h4 className="text-white font-bold flex items-center space-x-2">
                <Share2 size={18} className="text-blue-500" />
                <span>Chia sẻ bài viết</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 rounded-xl transition-colors">Facebook</button>
                <button className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold py-2 rounded-xl transition-colors">Twitter</button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold px-2">Tin liên quan</h4>
              <div className="space-y-4">
                {newsItems.filter(item => item.id !== news.id).slice(0, 2).map(item => (
                  <Link key={item.id} to={`/news/${item.id}`} className="block group">
                    <div className="bg-zinc-900 rounded-2xl p-3 border border-zinc-800 group-hover:border-blue-500/50 transition-all flex gap-3">
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-white text-sm font-bold line-clamp-2 group-hover:text-blue-400 transition-colors">{item.title}</h5>
                        <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">{item.date}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
