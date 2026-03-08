import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, MessageCircle, ShoppingCart, User, Newspaper } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function BottomNav() {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-blue-900/30 z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        <Link 
          to="/" 
          className={`flex flex-col items-center space-y-1 ${isActive("/") ? "text-blue-500" : "text-gray-400"}`}
        >
          <Home size={20} />
          <span className="text-[10px] font-medium">Trang chủ</span>
        </Link>

        <Link 
          to="/news" 
          className={`flex flex-col items-center space-y-1 ${isActive("/news") ? "text-blue-500" : "text-gray-400"}`}
        >
          <Newspaper size={20} />
          <span className="text-[10px] font-medium">Tin tức</span>
        </Link>

        <Link 
          to="/cart" 
          className={`relative flex flex-col items-center space-y-1 ${isActive("/cart") ? "text-blue-500" : "text-gray-400"}`}
        >
          <ShoppingCart size={20} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
          <span className="text-[10px] font-medium">Giỏ hàng</span>
        </Link>

        {user ? (
          <Link 
            to="/profile" 
            className={`flex flex-col items-center space-y-1 ${isActive("/profile") ? "text-blue-500" : "text-gray-400"}`}
          >
            <img src={user.avatar} alt={user.username} className="w-5 h-5 rounded-full border border-current" />
            <span className="text-[10px] font-medium">Tôi</span>
          </Link>
        ) : (
          <Link 
            to="/login" 
            className={`flex flex-col items-center space-y-1 ${isActive("/login") ? "text-blue-500" : "text-gray-400"}`}
          >
            <User size={20} />
            <span className="text-[10px] font-medium">Đăng nhập</span>
          </Link>
        )}
      </div>
    </div>
  );
}
