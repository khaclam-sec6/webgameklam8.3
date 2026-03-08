import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Facebook, Youtube, Instagram } from "lucide-react";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { toast } from "react-hot-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast.success("Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm nhất có thể.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setLoading(false);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-12"
    >
      <Helmet>
        <title>Liên hệ - MOD KLAM</title>
        <meta name="description" content="Liên hệ với đội ngũ hỗ trợ của MOD KLAM để được giải đáp thắc mắc hoặc báo lỗi." />
      </Helmet>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-white">Liên hệ với chúng tôi</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Bạn có câu hỏi, góp ý hoặc cần hỗ trợ kỹ thuật? Đừng ngần ngại liên hệ với đội ngũ của chúng tôi.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 space-y-8 shadow-xl">
            <h2 className="text-2xl font-black text-white">Thông tin liên hệ</h2>
            
            <div className="space-y-6">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</p>
                  <p className="text-white font-medium">support@modgameklam.com</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-green-600/10 p-3 rounded-xl text-green-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Điện thoại</p>
                  <p className="text-white font-medium">+84 123 456 789</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-purple-600/10 p-3 rounded-xl text-purple-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Địa chỉ</p>
                  <p className="text-white font-medium">Hà Nội, Việt Nam</p>
                </div>
              </motion.div>
            </div>

            <div className="pt-8 border-t border-zinc-800">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Mạng xã hội</p>
              <div className="flex space-x-4">
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://www.facebook.com/dlamdzais1traidat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-zinc-800 hover:bg-blue-600 p-3 rounded-xl text-gray-400 hover:text-white transition-all"
                  title="Facebook"
                >
                  <Facebook size={20} />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href="#" 
                  className="bg-zinc-800 hover:bg-red-600 p-3 rounded-xl text-gray-400 hover:text-white transition-all"
                  title="YouTube"
                >
                  <Youtube size={20} />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href="#" 
                  className="bg-zinc-800 hover:bg-pink-600 p-3 rounded-xl text-gray-400 hover:text-white transition-all"
                  title="Instagram"
                >
                  <Instagram size={20} />
                </motion.a>
              </div>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-blue-600 p-8 rounded-3xl text-white space-y-4 relative overflow-hidden shadow-xl shadow-blue-600/20"
          >
            <MessageSquare size={48} className="text-white/20 absolute -right-4 -bottom-4 rotate-12" />
            <h3 className="text-xl font-black">Hỗ trợ 24/7</h3>
            <p className="text-blue-100 text-sm leading-relaxed">Đội ngũ kỹ thuật của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc của bạn về việc cài đặt và sử dụng các bản MOD.</p>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-zinc-800 space-y-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Họ và tên</label>
                <input 
                  type="text" required
                  className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white"
                  placeholder="Nguyễn Văn A"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Email</label>
                <input 
                  type="email" required
                  className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 ml-1">Chủ đề</label>
              <input 
                type="text" required
                className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white"
                placeholder="Tôi cần hỗ trợ về..."
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 ml-1">Nội dung tin nhắn</label>
              <textarea 
                required rows={6}
                className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white resize-none"
                placeholder="Nhập nội dung tin nhắn của bạn tại đây..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white py-5 rounded-2xl font-black transition-all flex items-center justify-center space-x-3 shadow-xl shadow-blue-600/20 group active:scale-[0.98]"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>GỬI TIN NHẮN</span>
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
