import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Trophy, Users, Zap } from "lucide-react";
import NinjaGame from "../components/NinjaGame.tsx";

export default function PlayGame() {
  const { gameName } = useParams();
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black text-white p-4 md:p-8"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Quay lại</span>
      </button>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
          Đang chơi: {gameName}
        </h1>
        
        <div className="aspect-video bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center mb-8 shadow-2xl shadow-green-900/20">
          {gameName === "Ninja Chibi" ? (
            <NinjaGame />
          ) : (
            <p className="text-zinc-500 text-xl font-bold">Trình phát game đang tải...</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex items-center space-x-4">
            <Trophy className="text-yellow-500" size={32} />
            <div>
              <p className="text-sm text-gray-400">Kỷ lục</p>
              <p className="text-xl font-bold">99,999</p>
            </div>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex items-center space-x-4">
            <Users className="text-blue-500" size={32} />
            <div>
              <p className="text-sm text-gray-400">Người chơi</p>
              <p className="text-xl font-bold">1,234</p>
            </div>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex items-center space-x-4">
            <Zap className="text-rose-500" size={32} />
            <div>
              <p className="text-sm text-gray-400">Độ khó</p>
              <p className="text-xl font-bold">Trung bình</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
