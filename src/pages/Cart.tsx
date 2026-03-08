import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.tsx";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-6xl mx-auto space-y-8 pb-20"
    >
      <Helmet>
        <title>{`Giỏ hàng (${totalItems}) | MOD KLAM`}</title>
      </Helmet>

      <div className="flex items-center space-x-3">
        <ShoppingCart size={32} className="text-blue-500" />
        <h1 className="text-3xl font-black text-white">Giỏ hàng của bạn</h1>
      </div>

      {cart.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 rounded-3xl border border-zinc-800 p-12 text-center space-y-6"
        >
          <div className="w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-gray-500">
            <ShoppingCart size={48} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Giỏ hàng trống</h2>
            <p className="text-gray-400">Bạn chưa thêm bản MOD nào vào giỏ hàng.</p>
          </div>
          <Link 
            to="/mods" 
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20"
          >
            <span>Khám phá kho MOD</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div 
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4 flex flex-col sm:flex-row items-center gap-6 hover:border-zinc-700 transition-all duration-300"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full sm:w-32 h-32 sm:h-24 object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
                
                <div className="flex-grow space-y-1 text-center sm:text-left">
                  <Link to={`/mods/${item._id}`} className="text-lg font-bold text-white hover:text-blue-400 transition-colors line-clamp-1">
                    {item.title}
                  </Link>
                  <p className="text-sm text-gray-500">{item.gameName}</p>
                  <p className="text-blue-500 font-bold">
                    {item.price > 0 ? `${item.price.toLocaleString("vi-VN")}đ` : "Miễn phí"}
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-black rounded-lg border border-zinc-800">
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="p-2 text-gray-400 hover:text-white transition-all active:scale-125"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-bold text-white">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="p-2 text-gray-400 hover:text-white transition-all active:scale-125"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all hover:scale-110 active:scale-90"
                    title="Xóa khỏi giỏ hàng"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
            
            <div className="flex justify-end">
              <button 
                onClick={clearCart}
                className="text-sm text-gray-500 hover:text-red-500 transition-all flex items-center space-x-1 hover:scale-105 active:scale-95"
              >
                <Trash2 size={16} />
                <span>Xóa tất cả</span>
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 space-y-6 sticky top-24"
            >
              <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Tổng đơn hàng</h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Số lượng MOD:</span>
                  <span className="text-white font-medium">{totalItems}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tạm tính:</span>
                  <span className="text-white font-medium">{totalPrice.toLocaleString("vi-VN")}đ</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Giảm giá:</span>
                  <span className="text-green-500 font-medium">0đ</span>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-4 flex justify-between items-center">
                <span className="text-gray-300 font-medium">Tổng cộng:</span>
                <span className="text-2xl font-black text-blue-500">{totalPrice.toLocaleString("vi-VN")}đ</span>
              </div>

              <button 
                onClick={() => navigate("/checkout")}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
              >
                TIẾN HÀNH THANH TOÁN
              </button>
              
              <p className="text-xs text-center text-gray-500">
                Bằng việc thanh toán, bạn đồng ý với các điều khoản dịch vụ của chúng tôi.
              </p>
            </motion.div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
