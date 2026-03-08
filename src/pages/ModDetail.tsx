import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { useCart } from "../context/CartContext.tsx";
import { Helmet } from "react-helmet-async";
import { 
  Download, Eye, Calendar, User, ChevronLeft, 
  ShieldCheck, Zap, Info, Star, MessageSquare, Send, Trash2, ShoppingCart
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";

interface Mod {
  _id: string;
  title: string;
  description: string;
  gameName: string;
  version: string;
  imageUrl: string;
  downloadUrl: string;
  downloads: number;
  views: number;
  category: string;
  price: number;
  author: { _id: string; username: string };
  features: string[];
  installationGuide?: string;
  rating: number;
  createdAt: string;
}

interface Comment {
  _id: string;
  content: string;
  author: { _id: string; username: string; avatar: string };
  createdAt: string;
}

export default function ModDetail() {
  const { id } = useParams();
  const [mod, setMod] = useState<Mod | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const { user } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMod = async () => {
      try {
        const res = await fetch(`/api/mods/${id}`);
        if (res.ok) {
          const data = await res.json();
          setMod(data);
        }
      } catch (error) {
        console.error("Error fetching mod:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchComments = async () => {
      try {
        const res = await fetch(`/api/mods/${id}/comments`);
        if (res.ok) {
          const data = await res.json();
          setComments(data);
        }
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    };

    fetchMod();
    fetchComments();
  }, [id]);

  const handleDownload = async () => {
    if (!user) {
      toast.error("Vui lòng đăng nhập để tải MOD");
      return;
    }

    try {
      // Call API to increment downloads
      const res = await fetch(`/api/mods/${id}/download`, {
        method: "POST",
      });

      if (res.ok) {
        const data = await res.json();
        // Update local state
        setMod((prev) => prev ? { ...prev, downloads: data.downloads } : null);
      }
    } catch (error) {
      console.error("Error incrementing downloads:", error);
    }

    window.open(mod?.downloadUrl, "_blank");
    toast.success("Đang bắt đầu tải xuống...");
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Vui lòng đăng nhập để bình luận");
      return;
    }
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/mods/${id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment }),
      });

      if (res.ok) {
        const addedComment = await res.json();
        setComments([addedComment, ...comments]);
        setNewComment("");
        toast.success("Đã gửi bình luận");
      } else {
        toast.error("Không thể gửi bình luận");
      }
    } catch (error) {
      toast.error("Lỗi hệ thống");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRate = async (value: number) => {
    if (!user) {
      toast.error("Vui lòng đăng nhập để đánh giá");
      return;
    }

    try {
      const res = await fetch(`/api/mods/${id}/rate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: value }),
      });

      if (res.ok) {
        const data = await res.json();
        setMod({ ...mod!, rating: data.rating });
        toast.success("Cảm ơn bạn đã đánh giá!");
      } else {
        toast.error("Không thể gửi đánh giá");
      }
    } catch (error) {
      toast.error("Lỗi hệ thống");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bình luận này?")) return;

    try {
      const res = await fetch(`/api/mods/comments/${commentId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setComments(comments.filter((c) => c._id !== commentId));
        toast.success("Đã xóa bình luận");
      } else {
        toast.error("Không thể xóa bình luận");
      }
    } catch (error) {
      toast.error("Lỗi hệ thống");
    }
  };

  const handleAddToCart = () => {
    if (!mod) return;
    addToCart({
      _id: mod._id,
      title: mod.title,
      gameName: mod.gameName,
      imageUrl: mod.imageUrl,
      price: mod.price || 0,
    });
    toast.success("Đã thêm vào giỏ hàng!");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-blue-500">Loading...</div>;
  if (!mod) return <div className="text-center py-20 text-white">MOD không tồn tại</div>;

  const pageTitle = `Hướng dẫn cài đặt ${mod.title} - MOD ${mod.gameName} | MOD KLAM`;
  const pageDescription = `Xem ngay hướng dẫn cài đặt chi tiết bản MOD ${mod.title} cho game ${mod.gameName}. ${mod.description.substring(0, 150)}...`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-6xl mx-auto space-y-8 pb-20"
    >
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={mod.imageUrl} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={mod.imageUrl} />
        <link rel="canonical" href={`https://ais-dev-y34g4eqp5geznsr5axgrto-541724540069.asia-southeast1.run.app/mods/${mod._id}`} />
      </Helmet>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Link to="/mods" className="inline-flex items-center text-gray-400 hover:text-blue-500 transition-all group active:scale-95">
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Quay lại kho MOD</span>
        </Link>
        <div className="flex items-center space-x-2 text-xs text-gray-500 uppercase tracking-widest font-bold">
          <span className="text-blue-500">Trang chủ</span>
          <span>/</span>
          <span className="text-blue-500">Kho MOD</span>
          <span>/</span>
          <span className="text-white">Hướng dẫn cài đặt</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Content */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
          >
            <div className="p-8 border-b border-zinc-800 bg-gradient-to-r from-blue-900/20 to-transparent">
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter">
                  {mod.category}
                </span>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">v{mod.version}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                HƯỚNG DẪN CÀI ĐẶT <br />
                <span className="text-blue-500 uppercase">{mod.title}</span>
              </h1>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center space-x-2">
                  <User size={18} className="text-blue-500" />
                  <span className="text-gray-400 text-sm">Người đăng: <span className="text-white font-bold">{mod.author.username}</span></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={18} className="text-blue-500" />
                  <span className="text-gray-400 text-sm">Cập nhật: <span className="text-white font-bold">{new Date(mod.createdAt).toLocaleDateString("vi-VN")}</span></span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck size={18} className="text-green-500" />
                  <span className="text-green-500 text-sm font-bold uppercase tracking-widest">Đã kiểm duyệt</span>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-10">
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-inner group">
                <img 
                  src={mod.imageUrl} 
                  alt={mod.title} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Features Section */}
              {mod.features && mod.features.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">Tính năng bản MOD</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mod.features.map((feature, index) => (
                      <div key={index} className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50 flex items-center space-x-4 group hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02]">
                        <div className="bg-blue-600/20 p-2 rounded-lg text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Zap size={16} />
                        </div>
                        <span className="text-gray-300 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Installation Guide Section - THE MAIN FOCUS */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">Các bước cài đặt chi tiết</h2>
                </div>
                
                {mod.installationGuide ? (
                  <div className="bg-zinc-800/30 rounded-3xl border border-zinc-800 overflow-hidden">
                    <div className="bg-zinc-800/50 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Vui lòng đọc kỹ trước khi thực hiện</span>
                      <ShieldCheck size={18} className="text-green-500" />
                    </div>
                    <div className="p-8">
                      <div className="prose prose-invert max-w-none">
                        <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-lg font-medium space-y-4">
                          {mod.installationGuide.split('\n').map((line, i) => (
                            <p key={i} className={line.startsWith('B') || line.startsWith('Step') || /^\d+\./.test(line) ? "text-white font-black bg-zinc-800/50 p-4 rounded-xl border-l-4 border-blue-500" : ""}>
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-zinc-900 p-8 rounded-3xl border border-dashed border-zinc-800 text-center">
                    <p className="text-gray-500 italic">Bản MOD này rất dễ cài đặt, bạn chỉ cần tải về và mở file APK là xong!</p>
                  </div>
                )}
              </div>

              {/* Description Section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-1 h-8 bg-zinc-600 rounded-full"></div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">Thông tin bổ sung</h2>
                </div>
                <div className="text-gray-400 leading-relaxed whitespace-pre-wrap bg-black/20 p-8 rounded-3xl border border-zinc-800/50 italic">
                  {mod.description}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Comments Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-white flex items-center space-x-3">
              <MessageSquare size={24} className="text-blue-500" />
              <span>Bình luận ({comments.length})</span>
            </h2>

            {/* Comment Form */}
            <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
              {user ? (
                <form onSubmit={handleAddComment} className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-xl object-cover" />
                    <div className="flex-grow">
                      <textarea 
                        placeholder="Viết cảm nghĩ của bạn về bản MOD này..." 
                        className="w-full bg-black/30 border border-zinc-800 rounded-2xl p-4 text-white focus:outline-none focus:border-blue-500 transition-all min-h-[100px]"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button 
                      disabled={submitting || !newComment.trim()}
                      className="btn-primary !py-3 flex items-center space-x-2"
                    >
                      <span>Gửi bình luận</span>
                      <Send size={18} />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500">Vui lòng <Link to="/login" className="text-blue-500 font-bold hover:underline">đăng nhập</Link> để tham gia thảo luận.</p>
                </div>
              )}
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <motion.div 
                    key={comment._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800/50 flex space-x-4 hover:border-zinc-700 transition-all duration-300"
                  >
                    <img src={comment.author.avatar} alt={comment.author.username} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="flex-grow space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white">{comment.author.username}</span>
                          <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">
                            {new Date(comment.createdAt).toLocaleDateString("vi-VN")}
                          </span>
                        </div>
                        {(user?.id === comment.author._id || user?.role === "admin") && (
                          <button 
                            onClick={() => handleDeleteComment(comment._id)}
                            className="text-gray-600 hover:text-red-500 transition-all p-1 hover:scale-110 active:scale-90"
                            title="Xóa bình luận"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{comment.content}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-10 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
                  <p className="text-gray-600 italic">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 space-y-6 sticky top-24"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/50 p-4 rounded-2xl text-center border border-zinc-800">
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Giá</p>
                <p className="text-2xl font-black text-blue-500">{mod.price > 0 ? `${mod.price.toLocaleString("vi-VN")}đ` : "Miễn phí"}</p>
              </div>
              <div className="bg-black/50 p-4 rounded-2xl text-center border border-zinc-800">
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Lượt tải</p>
                <p className="text-2xl font-black text-white">{mod.downloads.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-3 py-4 border-y border-zinc-800">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest text-center">Đánh giá của bạn</p>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => handleRate(star)}
                    className="text-gray-700 hover:text-yellow-500 transition-all transform hover:scale-125 active:scale-90"
                  >
                    <Star 
                      size={28} 
                      fill={(hoverRating || 0) >= star ? "currentColor" : "none"} 
                      className={(hoverRating || 0) >= star ? "text-yellow-500" : ""}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {mod.price > 0 && (
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-emerald-600/10 hover:bg-emerald-600 text-emerald-500 hover:text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-3 border border-emerald-500/20 active:scale-95"
                >
                  <ShoppingCart size={20} />
                  <span>THÊM VÀO GIỎ HÀNG</span>
                </button>
              )}

              <button 
                onClick={handleDownload}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center space-x-3 shadow-xl shadow-blue-600/20 group active:scale-95"
              >
                <Download size={24} className="group-hover:translate-y-1 transition-transform" />
                <span>{mod.price > 0 ? "TẢI MOD NGAY (SAU KHI MUA)" : "TẢI MOD NGAY"}</span>
              </button>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800">
              <div className="flex items-center space-x-3 text-green-500">
                <ShieldCheck size={20} />
                <span className="text-sm font-medium">Đã kiểm duyệt an toàn</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Zap size={20} className="text-yellow-500" />
                <span className="text-sm">Cài đặt nhanh chóng</span>
              </div>
            </div>

            {!user && (
              <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded-2xl">
                <p className="text-xs text-blue-400 text-center">
                  Bạn cần <Link to="/login" className="font-bold underline">đăng nhập</Link> để có thể tải xuống các bản MOD.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
