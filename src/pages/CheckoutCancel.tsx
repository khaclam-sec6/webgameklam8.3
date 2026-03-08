import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import { XCircle, ArrowLeft } from "lucide-react";

export default function CheckoutCancel() {
  return (
    <div className="max-w-3xl mx-auto py-20 text-center space-y-8">
      <Helmet>
        <title>Hủy thanh toán | MOD KLAM</title>
      </Helmet>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-900 p-12 rounded-3xl border border-zinc-800 flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
          <XCircle size={48} className="text-red-500" />
        </div>
        <h1 className="text-3xl font-black text-white mb-4">Thanh toán đã bị hủy</h1>
        <p className="text-gray-400 mb-8 max-w-md">
          Bạn đã hủy quá trình thanh toán. Đơn hàng của bạn chưa được xử lý và bạn chưa bị trừ tiền.
        </p>
        <div className="flex space-x-4">
          <Link 
            to="/cart" 
            className="flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-xl font-bold transition-all"
          >
            <ArrowLeft size={20} />
            <span>Quay lại giỏ hàng</span>
          </Link>
          <Link 
            to="/mods" 
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
