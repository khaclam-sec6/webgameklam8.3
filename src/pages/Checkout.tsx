import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.tsx";
import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";
import { CreditCard, Wallet, Building, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  
  const [paymentMethod, setPaymentMethod] = useState("bank_transfer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect to cart if empty
  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Vui lòng nhập họ và tên");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Vui lòng nhập địa chỉ email");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Địa chỉ email không hợp lệ");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const orderData = {
        customerName: formData.name,
        customerEmail: formData.email,
        items: cart.map(item => ({
          modId: item._id,
          title: item.title,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: totalPrice,
        paymentMethod
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        const data = await res.json();
        
        if (paymentMethod === "stripe" && data.checkoutUrl) {
          window.location.href = data.checkoutUrl;
        } else {
          clearCart();
          navigate("/checkout/success?session_id=manual&order_id=" + data.orderId);
        }
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Có lỗi xảy ra khi đặt hàng");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Lỗi kết nối máy chủ");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-6xl mx-auto space-y-8 pb-20"
    >
      <Helmet>
        <title>Thanh toán | MOD KLAM</title>
      </Helmet>

      <div className="flex items-center space-x-4">
        <Link to="/cart" className="text-gray-400 hover:text-white transition-all p-2 bg-zinc-900 rounded-full border border-zinc-800 hover:scale-110 active:scale-90">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-black text-white">Thanh toán</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-6"
          >
            <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Thông tin khách hàng</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Họ và tên</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nhập họ và tên của bạn"
                  className="w-full bg-black/50 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Địa chỉ Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Nhập email để nhận link tải"
                  className="w-full bg-black/50 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
                <p className="text-xs text-gray-500 mt-2">Link tải MOD sẽ được gửi vào email này sau khi thanh toán thành công.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-6"
          >
            <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Phương thức thanh toán</h2>
            
            <div className="space-y-3">
              <label 
                className={`flex items-center p-4 rounded-2xl border cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  paymentMethod === "bank_transfer" 
                    ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10" 
                    : "border-zinc-800 bg-black/50 hover:border-zinc-600"
                }`}
              >
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="bank_transfer"
                  checked={paymentMethod === "bank_transfer"}
                  onChange={() => setPaymentMethod("bank_transfer")}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${
                  paymentMethod === "bank_transfer" ? "border-blue-500" : "border-gray-500"
                }`}>
                  {paymentMethod === "bank_transfer" && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>}
                </div>
                <Building size={24} className={paymentMethod === "bank_transfer" ? "text-blue-500" : "text-gray-400"} />
                <div className="ml-4">
                  <p className="font-bold text-white">Chuyển khoản ngân hàng</p>
                  <p className="text-sm text-gray-500">Thanh toán qua mã QR (Vietcombank, Techcombank...)</p>
                </div>
              </label>

              <label 
                className={`flex items-center p-4 rounded-2xl border cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  paymentMethod === "momo" 
                    ? "border-pink-500 bg-pink-500/10 shadow-lg shadow-pink-500/10" 
                    : "border-zinc-800 bg-black/50 hover:border-zinc-600"
                }`}
              >
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="momo"
                  checked={paymentMethod === "momo"}
                  onChange={() => setPaymentMethod("momo")}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${
                  paymentMethod === "momo" ? "border-pink-500" : "border-gray-500"
                }`}>
                  {paymentMethod === "momo" && <div className="w-2.5 h-2.5 bg-pink-500 rounded-full"></div>}
                </div>
                <Wallet size={24} className={paymentMethod === "momo" ? "text-pink-500" : "text-gray-400"} />
                <div className="ml-4">
                  <p className="font-bold text-white">Ví MoMo</p>
                  <p className="text-sm text-gray-500">Thanh toán nhanh qua ứng dụng MoMo</p>
                </div>
              </label>

              <label 
                className={`flex items-center p-4 rounded-2xl border cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  paymentMethod === "stripe" 
                    ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/10" 
                    : "border-zinc-800 bg-black/50 hover:border-zinc-600"
                }`}
              >
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="stripe"
                  checked={paymentMethod === "stripe"}
                  onChange={() => setPaymentMethod("stripe")}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${
                  paymentMethod === "stripe" ? "border-indigo-500" : "border-gray-500"
                }`}>
                  {paymentMethod === "stripe" && <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>}
                </div>
                <CreditCard size={24} className={paymentMethod === "stripe" ? "text-indigo-500" : "text-gray-400"} />
                <div className="ml-4">
                  <p className="font-bold text-white">Thẻ tín dụng / Ghi nợ</p>
                  <p className="text-sm text-gray-500">Thanh toán an toàn qua Stripe (Visa, Mastercard)</p>
                </div>
              </label>
            </div>
          </motion.div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-6 sticky top-24"
          >
            <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item._id} className="flex items-center space-x-4">
                  <div className="relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-16 h-16 object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-white line-clamp-1">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.gameName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-blue-400">
                      {item.price > 0 ? `${(item.price * item.quantity).toLocaleString("vi-VN")}đ` : "Miễn phí"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-sm border-t border-zinc-800 pt-4">
              <div className="flex justify-between text-gray-400">
                <span>Tạm tính ({totalItems} sản phẩm):</span>
                <span className="text-white font-medium">{totalPrice.toLocaleString("vi-VN")}đ</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Giảm giá:</span>
                <span className="text-green-500 font-medium">0đ</span>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-4 flex justify-between items-center">
              <span className="text-gray-300 font-medium">Tổng thanh toán:</span>
              <span className="text-3xl font-black text-blue-500">{totalPrice.toLocaleString("vi-VN")}đ</span>
            </div>

            <button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-gray-400 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <span>Đang xử lý...</span>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  <span>XÁC NHẬN ĐẶT HÀNG</span>
                </>
              )}
            </button>
            
            <div className="text-center">
              <p className="text-xs text-gray-500 flex items-center justify-center space-x-1">
                <span>Thanh toán an toàn và bảo mật</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
