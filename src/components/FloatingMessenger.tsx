import React from "react";
import { motion } from "motion/react";

export default function FloatingMessenger() {
  return (
    <motion.a
      href="https://www.facebook.com/dlamdzais1traidat"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 right-6 md:bottom-12 md:right-12 z-[60] group"
      title="Chat với chúng tôi"
    >
      <div className="relative">
        {/* Pulsing background effect */}
        <div className="absolute inset-0 bg-[#00B2FF] rounded-full blur-xl opacity-40 group-hover:opacity-60 animate-pulse"></div>
        
        {/* Main Button */}
        <div className="relative bg-[#00B2FF] p-2.5 md:p-3 rounded-full shadow-2xl shadow-blue-500/50 border border-white/20 flex items-center justify-center">
          <svg 
            viewBox="0 0 24 24" 
            className="w-6 h-6 md:w-7 md:h-7 fill-current text-white"
          >
            <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.453 5.502 3.71 7.195V22l3.388-1.858c.92.255 1.895.394 2.902.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.14 12.313l-2.56-2.733-4.99 2.733 5.48-5.82 2.62 2.733 4.93-2.733-5.48 5.82z" />
          </svg>
        </div>

        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-zinc-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap hidden md:block">
          Chat với KLAM
        </div>
      </div>
    </motion.a>
  );
}
