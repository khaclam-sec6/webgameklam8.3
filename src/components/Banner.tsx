import React, { useState, useEffect } from "react";
import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Banner() {
  const [banner, setBanner] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data.banner && data.banner.active) {
          setBanner(data.banner);
        }
      } catch (error) {
        console.error("Error fetching banner:", error);
      }
    };
    fetchBanner();
  }, []);

  if (!banner || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-blue-600 relative overflow-hidden"
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between relative z-10">
          <div className="flex-grow flex items-center justify-center space-x-4">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest text-white border border-white/30">QUẢNG CÁO</span>
            <p className="text-white font-bold text-sm md:text-base">{banner.text}</p>
            {banner.link && (
              <a 
                href={banner.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-4 py-1 rounded-full text-xs font-black hover:bg-blue-50 transition-all flex items-center space-x-1"
              >
                <span>XEM NGAY</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
          <button 
            onClick={() => setIsVisible(false)}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-full bg-white/10 skew-x-[-45deg] translate-x-32"></div>
        <div className="absolute top-0 left-0 w-32 h-full bg-white/5 skew-x-[-45deg] -translate-x-16"></div>
      </motion.div>
    </AnimatePresence>
  );
}
