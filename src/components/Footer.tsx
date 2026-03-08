import { Facebook, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 border-t border-white/5 py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h3 className="text-3xl font-black text-white tracking-tighter">
              GAME <span className="text-blue-500">KLAM</span>
            </h3>
            <p className="text-gray-400 max-w-md text-lg leading-relaxed">
              Nền tảng chia sẻ game và ứng dụng hàng đầu Việt Nam. Chúng tôi cung cấp các bản game chất lượng, an toàn và hoàn toàn miễn phí cho cộng đồng game thủ.
            </p>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 text-xs uppercase tracking-[0.2em]">Liên kết</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-bold">
              <li><a href="#" className="hover:text-blue-400 transition-all hover:translate-x-2 inline-block">VỀ CHÚNG TÔI</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-all hover:translate-x-2 inline-block">ĐIỀU KHOẢN DỊCH VỤ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-all hover:translate-x-2 inline-block">CHÍNH SÁCH BẢO MẬT</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-all hover:translate-x-2 inline-block">LIÊN HỆ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 text-xs uppercase tracking-[0.2em]">Mạng xã hội</h4>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, color: "hover:bg-blue-600", href: "https://www.facebook.com/dlamdzais1traidat" },
                { icon: Youtube, color: "hover:bg-red-600", href: "#" },
                { icon: Instagram, color: "hover:bg-pink-600", href: "#" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center text-gray-400 ${social.color} hover:text-white transition-all hover:scale-110 active:scale-90 hover:shadow-lg`}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-20 pt-10 border-t border-white/5 text-center">
          <p className="text-gray-600 text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} <span className="text-white font-bold">GAME KLAM</span>. All rights reserved. <br className="md:hidden" />
            <span className="hidden md:inline"> | </span> Designed with <span className="text-red-500">❤️</span> for Gamers.
          </p>
        </div>
      </div>
    </footer>
  );
}
