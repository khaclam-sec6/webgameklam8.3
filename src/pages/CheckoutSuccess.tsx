import React, { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.tsx";
import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function CheckoutSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const orderId = searchParams.get("order_id");
  const { clearCart } = useCart();
  const navigate = useNavigate();
  
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!sessionId || !orderId) {
      setStatus("error");
      setErrorMessage("Thiếu thông tin xác minh thanh toán.");
      return;
    }

    if (sessionId === "manual") {
      setStatus("success");
      clearCart();
      return;
    }

    const verifyPayment = async () => {
      try {
        const res = await fetch("/api/orders/verify-stripe", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessionId, orderId }),
        });

        if (res.ok) {
          setStatus("success");
          clearCart();
        } else {
          const data = await res.json();
          setStatus("error");
          setErrorMessage(data.message || "Xác minh thanh toán thất bại.");
        }
      } catch (error) {
        console.error("Error verifying payment:", error);
        setStatus("error");
        setErrorMessage("Lỗi kết nối máy chủ khi xác minh thanh toán.");
      }
    };

    verifyPayment();
  }, [sessionId, orderId, clearCart]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-3xl mx-auto py-20 text-center space-y-8"
    >
      <Helmet>
        <title>Thanh toán thành công | MOD KLAM</title>
      </Helmet>
      
      <div className="bg-zinc-900 p-12 rounded-3xl border border-zinc-800 flex flex-col items-center shadow-2xl">
        {status === "verifying" && (
          <>
            <Loader2 size={48} className="text-blue-500 animate-spin mb-6" />
            <h1 className="text-3xl font-black text-white mb-4">Đang xác minh thanh toán...</h1>
            <p className="text-gray-400 mb-8">Vui lòng đợi trong giây lát.</p>
          </>
        )}

        {status === "success" && (
          <>
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle2 size={48} className="text-green-500" />
            </motion.div>
            <h1 className="text-3xl font-black text-white mb-4">Thanh toán thành công!</h1>
            <p className="text-gray-400 mb-8 max-w-md">
              Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đã được xác nhận và thông tin tải MOD đã được gửi đến email của bạn.
            </p>
            <Link 
              to="/mods" 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20"
            >
              Tiếp tục khám phá
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mb-6"
            >
              <XCircle size={48} className="text-red-500" />
            </motion.div>
            <h1 className="text-3xl font-black text-white mb-4">Lỗi xác minh thanh toán</h1>
            <p className="text-red-400 mb-8 max-w-md">{errorMessage}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
              >
                Liên hệ hỗ trợ
              </Link>
              <Link 
                to="/mods" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20"
              >
                Về trang chủ
              </Link>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
