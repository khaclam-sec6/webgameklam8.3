import express from "express";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./src/routes/authRoutes.js";
import modRoutes from "./src/routes/modRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import settingsRoutes from "./src/routes/settingsRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import { getSitemap } from "./src/controllers/seoController.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());
  app.use(cookieParser());

  // MongoDB Connection
  let MONGODB_URI = process.env.MONGODB_URI;
  
  if (!MONGODB_URI) {
    console.log("MONGODB_URI not found. Starting in-memory MongoDB server for development...");
    try {
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      const mongoServer = await MongoMemoryServer.create();
      MONGODB_URI = mongoServer.getUri();
      console.log("In-memory MongoDB server started at:", MONGODB_URI);
    } catch (error) {
      console.error("Failed to start in-memory MongoDB server:", error);
      MONGODB_URI = "mongodb://127.0.0.1:27017/modgameklam";
    }
  }

  mongoose.connect(MONGODB_URI)
    .then(async () => {
      console.log("Successfully connected to MongoDB");
      
      // Temporary Admin Upgrade & Seeding Logic
      try {
        const { User } = await import("./src/models/User.js");
        const { Mod } = await import("./src/models/Mod.js");
        const { News } = await import("./src/models/News.js");
        const adminEmail = "khaclamm436@gmail.com";
        
        let adminUser = await (User as any).findOne({ email: adminEmail });
        if (adminUser) {
          adminUser.role = "admin";
          await adminUser.save();
          console.log(`Successfully upgraded ${adminEmail} to ADMIN role.`);
        } else {
          // Create admin user if not exists
          const hashedPassword = await bcrypt.hash("123456789", 10);
          adminUser = await (User as any).create({
            username: "Admin",
            email: adminEmail,
            password: hashedPassword,
            role: "admin",
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Admin`
          });
          console.log(`Admin user ${adminEmail} created.`);
        }

        // Seed MODs only if empty
        const modCount = await (Mod as any).countDocuments();
        if (modCount === 0) {
          const seedMods = [
          {
            title: "Liên Quân Mobile MOD Menu VIP - Mùa 2024",
            gameName: "Liên Quân Mobile",
            description: "Bản MOD Menu chuyên dụng cho các game thủ muốn leo rank Cao Thủ, Thách Đấu. Tích hợp chống khóa acc (Anti-Ban) thế hệ mới. Hỗ trợ đầy đủ các tướng mới nhất.",
            version: "1.54.1.1",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/lq-vip-2024",
            features: ["Hack Map Sáng", "Hiện Ẩn Tướng Địch", "Cam Xa Siêu Rộng", "Tự Động Combo Kỹ Năng"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT CHI TIẾT:\n\n1. Gỡ bỏ hoàn toàn bản Liên Quân gốc trên máy (nếu có).\n2. Tải về file APK MOD từ nút 'Tải MOD Ngay'.\n3. Vào Cài đặt điện thoại -> Bảo mật -> Cho phép cài đặt ứng dụng từ nguồn không xác định.\n4. Tiến hành cài đặt file APK vừa tải.\n5. Mở game, cấp quyền 'Hiển thị trên các ứng dụng khác' để Menu MOD hiện lên.\n6. Đăng nhập và bật các tính năng cần thiết trong trận đấu.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 325,
            views: 1247,
            price: 145000,
            type: "mod"
          },
          {
            title: "MOD Skin Liên Quân Full Hiệu Ứng Tuyệt Sắc",
            gameName: "Liên Quân Mobile",
            description: "Bản MOD Skin an toàn nhất hiện nay. Giúp bạn trải nghiệm cảm giác sở hữu những bộ trang phục đắt giá nhất như Nakroth Thứ Nguyên Vệ Thần, Raz Muay Thái... mà không tốn một xu.",
            version: "1.54.1.1",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1563089145-599997674dc9?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/lq-skin-pro",
            features: ["Full Skin SSS & Tuyệt Sắc", "Hiệu ứng biến về cực đẹp", "Âm thanh trang phục gốc", "Không bị khóa tài khoản"],
            installationGuide: "HƯỚNG DẪN MOD SKIN:\n\n1. Tải file dữ liệu Skin (.zip).\n2. Sử dụng ứng dụng ZArchiver để giải nén file vừa tải.\n3. Sau khi giải nén, bạn sẽ được thư mục 'com.garena.game.kgvn'.\n4. Sao chép thư mục này và dán vào đường dẫn: Bộ nhớ thiết bị -> Android -> data.\n5. Chọn 'Ghi đè' nếu hệ thống hỏi.\n6. Vào game, chọn tướng và trang phục mặc định để thấy Skin MOD.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 527,
            views: 2186,
            price: 175000,
            type: "mod"
          },
          {
            title: "Free Fire MOD Menu Auto Headshot",
            gameName: "Free Fire",
            description: "Trở thành huyền thoại Booyah với bản MOD Menu Free Fire. Tự động khóa mục tiêu vào đầu đối thủ, giúp bạn chiến thắng mọi kèo đấu súng.",
            version: "1.103.1",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/ff-headshot-v2",
            features: ["Auto Headshot 100%", "Hiện Khung Xương Địch", "Bắn Không Giật", "Tăng Tốc Thay Đạn"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT FREE FIRE MOD:\n\n1. Tải file APK MOD và file OBB.\n2. Cài đặt file APK nhưng KHÔNG ĐƯỢC MỞ GAME NGAY.\n3. Vào thư mục Android/obb/ trên máy, tạo thư mục tên 'com.dts.freefireth' (nếu chưa có).\n4. Chép file OBB vừa tải vào thư mục vừa tạo.\n5. Cấp quyền 'Bộ nhớ' và 'Micro' cho game trong phần cài đặt ứng dụng.\n6. Mở game và bắt đầu trải nghiệm.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 186,
            views: 938,
            price: 199000,
            type: "mod"
          },
          {
            title: "Clash of Clans Private Server - Town Hall 16",
            gameName: "Clash of Clans",
            description: "Khám phá sức mạnh tối thượng với Server riêng Clash of Clans. Xây dựng nhà chính cấp 16, nâng cấp lính max level và tham gia các trận đánh không giới hạn tài nguyên.",
            version: "16.0.1",
            category: "Strategy",
            imageUrl: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/coc-th16-server",
            features: ["Vô Hạn GEMS & Vàng", "Lính Max Cấp Tức Thì", "Xây Nhà Không Chờ Đợi", "Hỗ Trợ Clan War"],
            installationGuide: "HƯỚNG DẪN CHƠI SERVER RIÊNG:\n\n1. Đây là bản APK độc lập, bạn không cần gỡ bản Clash of Clans gốc.\n2. Tải file APK về máy.\n3. Cài đặt file APK như một ứng dụng bình thường.\n4. Khi mở game, nếu yêu cầu cập nhật, hãy quay lại trang web của chúng tôi để tải bản mới nhất.\n5. Lưu ý: Dữ liệu ở Server này không liên kết với Server gốc của Supercell.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 238,
            views: 1562,
            price: 0,
            type: "mod"
          },
          {
            title: "Dragon City MOD Bất Tử (God Mode)",
            gameName: "Dragon City",
            description: "Bản MOD Dragon City hỗ trợ chế độ bất tử trong các trận đấu Arena và League. Giúp rồng của bạn không bao giờ mất máu, dễ dàng chiến thắng mọi đối thủ mạnh nhất.",
            version: "24.3.1",
            category: "Simulation",
            imageUrl: "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/dragon-city-godmode",
            features: ["Chế độ Bất Tử (God Mode)", "One Hit Kill (Đánh 1 phát chết)", "Tự động thắng trận", "Bỏ qua quảng cáo"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT DRAGON CITY MOD:\n\n1. Gỡ cài đặt bản Dragon City hiện tại trên máy.\n2. Tải file APK MOD về điện thoại.\n3. Cài đặt file APK và mở ứng dụng.\n4. Đăng nhập bằng tài khoản Facebook (Lưu ý: Phải gỡ ứng dụng Facebook trên máy trước khi đăng nhập để tránh lỗi).\n5. Kích hoạt Menu MOD và bật 'God Mode' khi vào trận đấu.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 417,
            views: 1893,
            price: 145000,
            type: "mod"
          },
          {
            title: "Plants vs. Zombies MOD Vô Hạn Tiền & Mặt Trời",
            gameName: "Plants vs. Zombies",
            description: "Trải nghiệm tựa game thủ thành huyền thoại với bản MOD vô hạn tài nguyên. Bạn có thể trồng cây liên tục mà không cần chờ mặt trời, mua sắm mọi vật phẩm trong cửa hàng Crazy Dave.",
            version: "3.5.2",
            category: "Strategy",
            imageUrl: "https://images.unsplash.com/photo-1542359551-8015e575e92a?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/pvz-unlimited-money",
            features: ["Vô hạn Mặt trời (Sun)", "Vô hạn Tiền (Coins/Gems)", "Không hồi chiêu cây", "Mở khóa tất cả các màn chơi"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT PVZ MOD:\n\n1. Tải file APK MOD về máy.\n2. Nếu máy báo 'Ứng dụng không an toàn', hãy chọn 'Vẫn cài đặt'.\n3. Sau khi cài đặt xong, mở game và hoàn thành màn hướng dẫn đầu tiên.\n4. Bạn sẽ thấy số lượng Tiền và Mặt trời đã được tăng lên mức tối đa.\n5. Tận hưởng trò chơi!",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 683,
            views: 2451,
            price: 175000,
            type: "mod"
          },
          {
            title: "Minecraft PE MOD Bất Tử & Mở Khóa Skin",
            gameName: "Minecraft",
            description: "Khám phá thế giới khối vuông kỳ diệu với bản MOD Minecraft PE. Mở khóa toàn bộ trang phục (Skin), gói kết cấu (Texture Pack) và chế độ bất tử giúp bạn thỏa sức sáng tạo.",
            version: "1.20.41",
            category: "Simulation",
            imageUrl: "https://images.unsplash.com/photo-1607988795691-3e0147c43c38?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/mcpe-godmode-skin",
            features: ["Mở khóa tất cả Skin cao cấp", "Chế độ Bất Tử", "Sát thương tối đa", "Không bị sát thương khi rơi"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT MINECRAFT MOD:\n\n1. Gỡ bản Minecraft hiện tại trên máy.\n2. Tải file APK MOD.\n3. Cài đặt và cấp quyền lưu trữ cho game.\n4. Đăng nhập bằng tài khoản Xbox (nếu cần) và bắt đầu chơi.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 1205,
            views: 4502,
            price: 199000,
            type: "mod"
          },
          {
            title: "Roblox MOD Menu Bay Xuyên Tường",
            gameName: "Roblox",
            description: "Bản MOD Menu Roblox cực đỉnh với các tính năng như bay, đi xuyên tường, nhảy siêu cao. Hoạt động tốt trên hầu hết các mini-game phổ biến như Blox Fruits, Brookhaven.",
            version: "2.615.524",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/roblox-menu-fly",
            features: ["Fly (Bay lượn)", "Wallhack (Đi xuyên tường)", "Super Jump (Nhảy siêu cao)", "Teleport (Dịch chuyển)"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT ROBLOX MOD:\n\n1. Xóa bản Roblox gốc.\n2. Cài đặt file APK MOD.\n3. Mở game, cấp quyền 'Hiển thị trên các ứng dụng khác'.\n4. Đăng nhập tài khoản (Khuyên dùng tài khoản phụ).\n5. Bật Menu MOD hình tròn trên màn hình để sử dụng.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 892,
            views: 3105,
            price: 145000,
            type: "mod"
          },
          {
            title: "GTA San Andreas Việt Hóa & MOD Xe Độ",
            gameName: "GTA San Andreas",
            description: "Trở về tuổi thơ với huyền thoại GTA San Andreas trên điện thoại. Bản MOD đã được Việt hóa 100% cốt truyện, kèm theo hàng trăm mẫu xe độ siêu xe cực chất.",
            version: "2.11.32",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/gta-sa-viethoa-xe",
            features: ["Việt hóa 100% cốt truyện", "MOD hơn 100 siêu xe", "Đồ họa HD siêu nét", "Menu CLEO tích hợp sẵn"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT GTA SA MOD:\n\n1. Tải file APK và file DATA (.zip).\n2. Cài đặt file APK (Không mở game).\n3. Giải nén file DATA, copy thư mục 'com.rockstargames.gtasa'.\n4. Dán vào đường dẫn: Android/data/.\n5. Mở game, chọn 'Offline' để chơi.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 1540,
            views: 5210,
            price: 175000,
            type: "mod"
          },
          {
            title: "Subway Surfers Vô Hạn Tiền & Chìa Khóa",
            gameName: "Subway Surfers",
            description: "Chạy không ngừng nghỉ với bản MOD Subway Surfers. Sở hữu ngay vô hạn tiền vàng, chìa khóa và ván trượt để phá vỡ mọi kỷ lục điểm số.",
            version: "3.26.0",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1623934199716-dc28818a6ec7?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/subway-surfers-money",
            features: ["Vô hạn Tiền vàng", "Vô hạn Chìa khóa", "Mở khóa tất cả nhân vật", "Mở khóa tất cả ván trượt"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT SUBWAY SURFERS MOD:\n\n1. Tải file APK MOD.\n2. Cài đặt đè lên bản cũ hoặc cài mới hoàn toàn.\n3. Mở game và tận hưởng số tiền khổng lồ.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 2100,
            views: 6800,
            price: 0,
            type: "mod"
          },
          {
            title: "Shadow Fight 2 MOD Max Level & Vũ Khí",
            gameName: "Shadow Fight 2",
            description: "Hóa thân thành chiến binh bóng tối vô song. Bản MOD cung cấp max level 52, vô hạn tiền, kim cương và mở khóa toàn bộ vũ khí mạnh nhất trò chơi.",
            version: "2.33.0",
            category: "RPG",
            imageUrl: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/sf2-max-level",
            features: ["Max Level 52", "Vô hạn Tiền & Kim cương", "Vô hạn Năng lượng", "Mở khóa tất cả vũ khí & giáp"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT SHADOW FIGHT 2 MOD:\n\n1. Tải file APK MOD.\n2. Tắt mạng (Wifi/4G) trước khi vào game lần đầu tiên.\n3. Hoàn thành bài hướng dẫn tân thủ.\n4. Bật mạng lại nếu muốn chơi các chế độ online (Lưu ý: Có nguy cơ bị ban nếu chơi online).",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 950,
            views: 3420,
            price: 199000,
            type: "mod"
          },
          {
            title: "PUBG Mobile MOD Hack Wall & Aimbot",
            gameName: "PUBG Mobile",
            description: "Thống trị chiến trường sinh tồn với bản MOD PUBG Mobile VIP. Hỗ trợ nhìn xuyên tường, tự động ngắm chuẩn xác và giảm giật súng tối đa.",
            version: "3.1.0",
            category: "Action",
            imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/pubg-wall-aimbot",
            features: ["Wallhack (Nhìn xuyên tường)", "Aimbot (Tự động ngắm)", "No Recoil (Không giật súng)", "Antiban (Chống khóa acc)"],
            installationGuide: "HƯỚNG DẪN CÀI ĐẶT PUBG MOBILE MOD:\n\n1. Yêu cầu máy đã Root hoặc sử dụng không gian ảo (Virtual Space).\n2. Tải file APK MOD và file OBB.\n3. Cài đặt APK, chép OBB vào Android/obb/com.tencent.ig.\n4. Mở ứng dụng MOD, cấp quyền Root (nếu có).\n5. Khởi động game từ ứng dụng MOD và kích hoạt tính năng.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 450,
            views: 2100,
            price: 245000,
            type: "mod"
          },
          // Games
          {
            title: "Genshin Impact Original",
            gameName: "Genshin Impact",
            description: "Bản gốc Genshin Impact từ nhà phát hành. Trải nghiệm thế giới mở Teyvat tuyệt đẹp.",
            version: "4.4.0",
            category: "Nhập Vai",
            imageUrl: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?q=80&w=800&auto=format&fit=crop",
            downloadUrl: "https://example.com/download/genshin-original",
            features: ["Đồ họa tuyệt đẹp", "Cốt truyện hấp dẫn", "Thế giới mở rộng lớn"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 1500,
            views: 5000,
            price: 0,
            type: "game"
          },
          {
            title: "Hành Động 1: Chibi Warrior",
            gameName: "Chibi Warrior",
            description: "Chiến đấu với các boss chibi cực ngầu.",
            version: "1.0.0",
            category: "Hành Động",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=warrior",
            downloadUrl: "https://example.com/download/chibi-warrior",
            features: ["Đồ họa chibi", "Chiến đấu nhanh"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 100,
            views: 500,
            price: 0,
            type: "game"
          },
          {
            title: "Hành Động 2: Ninja Chibi",
            gameName: "Ninja Chibi",
            description: "Nhảy và chém với ninja chibi.",
            version: "1.0.0",
            category: "Hành Động",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=ninja",
            downloadUrl: "https://example.com/download/ninja-chibi",
            features: ["Nhảy cao", "Chém nhanh"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 150,
            views: 600,
            price: 0,
            type: "game"
          },
          {
            title: "Nhập Vai 1: Chibi RPG",
            gameName: "Chibi RPG",
            description: "Phiêu lưu trong thế giới chibi.",
            version: "1.0.0",
            category: "Nhập Vai",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=rpg",
            downloadUrl: "https://example.com/download/chibi-rpg",
            features: ["Cốt truyện hay", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 200,
            views: 800,
            price: 0,
            type: "game"
          },
          {
            title: "Nhập Vai 2: Anime Quest",
            gameName: "Anime Quest",
            description: "Hành trình tìm kiếm kho báu.",
            version: "1.0.0",
            category: "Nhập Vai",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=quest",
            downloadUrl: "https://example.com/download/anime-quest",
            features: ["Nhiệm vụ thú vị", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 250,
            views: 900,
            price: 0,
            type: "game"
          },
          {
            title: "Thể Thao 1: Soccer Chibi",
            gameName: "Soccer Chibi",
            description: "Đá bóng phong cách chibi.",
            version: "1.0.0",
            category: "Thể Thao",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=soccer",
            downloadUrl: "https://example.com/download/soccer-chibi",
            features: ["Đá bóng vui", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 300,
            views: 1000,
            price: 0,
            type: "game"
          },
          {
            title: "Thể Thao 2: Tennis Chibi",
            gameName: "Tennis Chibi",
            description: "Tennis chibi cực vui.",
            version: "1.0.0",
            category: "Thể Thao",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=tennis",
            downloadUrl: "https://example.com/download/tennis-chibi",
            features: ["Tennis nhanh", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 350,
            views: 1100,
            price: 0,
            type: "game"
          },
          {
            title: "Casual 1: Pet Chibi",
            gameName: "Pet Chibi",
            description: "Chăm sóc thú cưng chibi.",
            version: "1.0.0",
            category: "Casual",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=pet",
            downloadUrl: "https://example.com/download/pet-chibi",
            features: ["Thú cưng đáng yêu", "Chăm sóc"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 400,
            views: 1200,
            price: 0,
            type: "game"
          },
          {
            title: "Casual 2: Garden Chibi",
            gameName: "Garden Chibi",
            description: "Trồng cây chibi.",
            version: "1.0.0",
            category: "Casual",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=garden",
            downloadUrl: "https://example.com/download/garden-chibi",
            features: ["Trồng cây", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 450,
            views: 1300,
            price: 0,
            type: "game"
          },
          {
            title: "Đua Xe 1: Kart Chibi",
            gameName: "Kart Chibi",
            description: "Đua xe kart chibi.",
            version: "1.0.0",
            category: "Đua Xe",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=kart",
            downloadUrl: "https://example.com/download/kart-chibi",
            features: ["Đua xe vui", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 500,
            views: 1400,
            price: 0,
            type: "game"
          },
          {
            title: "Đua Xe 2: Bike Chibi",
            gameName: "Bike Chibi",
            description: "Đua xe đạp chibi.",
            version: "1.0.0",
            category: "Đua Xe",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=bike",
            downloadUrl: "https://example.com/download/bike-chibi",
            features: ["Đua xe đạp", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 550,
            views: 1500,
            price: 0,
            type: "game"
          },
          {
            title: "Phiêu Lưu 1: Island Chibi",
            gameName: "Island Chibi",
            description: "Khám phá đảo chibi.",
            version: "1.0.0",
            category: "Phiêu Lưu",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=island",
            downloadUrl: "https://example.com/download/island-chibi",
            features: ["Khám phá", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 600,
            views: 1600,
            price: 0,
            type: "game"
          },
          {
            title: "Phiêu Lưu 2: Forest Chibi",
            gameName: "Forest Chibi",
            description: "Khám phá rừng chibi.",
            version: "1.0.0",
            category: "Phiêu Lưu",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=forest",
            downloadUrl: "https://example.com/download/forest-chibi",
            features: ["Khám phá rừng", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 650,
            views: 1700,
            price: 0,
            type: "game"
          },
          {
            title: "Giáo Dục 1: Math Chibi",
            gameName: "Math Chibi",
            description: "Học toán chibi.",
            version: "1.0.0",
            category: "Giáo Dục",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=math",
            downloadUrl: "https://example.com/download/math-chibi",
            features: ["Học toán", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 700,
            views: 1800,
            price: 0,
            type: "game"
          },
          {
            title: "Giáo Dục 2: ABC Chibi",
            gameName: "ABC Chibi",
            description: "Học chữ cái chibi.",
            version: "1.0.0",
            category: "Giáo Dục",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=abc",
            downloadUrl: "https://example.com/download/abc-chibi",
            features: ["Học chữ cái", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 750,
            views: 1900,
            price: 0,
            type: "game"
          },
          {
            title: "Arcade 1: Jump Chibi",
            gameName: "Jump Chibi",
            description: "Nhảy chibi.",
            version: "1.0.0",
            category: "Arcade",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=jump",
            downloadUrl: "https://example.com/download/jump-chibi",
            features: ["Nhảy", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 800,
            views: 2000,
            price: 0,
            type: "game"
          },
          {
            title: "Arcade 2: Run Chibi",
            gameName: "Run Chibi",
            description: "Chạy chibi.",
            version: "1.0.0",
            category: "Arcade",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=run",
            downloadUrl: "https://example.com/download/run-chibi",
            features: ["Chạy", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 850,
            views: 2100,
            price: 0,
            type: "game"
          },
          {
            title: "Câu Đố 1: Puzzle Chibi",
            gameName: "Puzzle Chibi",
            description: "Giải đố chibi.",
            version: "1.0.0",
            category: "Câu Đố",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=puzzle",
            downloadUrl: "https://example.com/download/puzzle-chibi",
            features: ["Giải đố", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 900,
            views: 2200,
            price: 0,
            type: "game"
          },
          {
            title: "Câu Đố 2: Match Chibi",
            gameName: "Match Chibi",
            description: "Ghép hình chibi.",
            version: "1.0.0",
            category: "Câu Đố",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=match",
            downloadUrl: "https://example.com/download/match-chibi",
            features: ["Ghép hình", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 950,
            views: 2300,
            price: 0,
            type: "game"
          },
          {
            title: "Mô Phỏng 1: Farm Chibi",
            gameName: "Farm Chibi",
            description: "Nông trại chibi.",
            version: "1.0.0",
            category: "Mô Phỏng",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=farm",
            downloadUrl: "https://example.com/download/farm-chibi",
            features: ["Nông trại", "Đồ họa chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 1000,
            views: 2400,
            price: 0,
            type: "game"
          },
          {
            title: "Mô Phỏng 2: City Chibi",
            gameName: "City Chibi",
            description: "Xây dựng thành phố chibi.",
            version: "1.0.0",
            category: "Mô Phỏng",
            imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=city",
            downloadUrl: "https://example.com/download/city-chibi",
            features: ["Xây dựng", "Nhân vật chibi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 1050,
            views: 2500,
            price: 0,
            type: "game"
          },
          {
            title: "Hamster Chef: Idle Restaurant",
            gameName: "Hamster Chef",
            description: "Quản lý nhà hàng của những chú Hamster đầu bếp đáng yêu.",
            version: "1.1.2",
            category: "Casual",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=hamster-chef",
            downloadUrl: "https://example.com/download/hamster-chef",
            features: ["Lối chơi Idle rảnh tay", "Nâng cấp nhà hàng", "Thu thập Hamster"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: true,
            downloads: 5600,
            views: 18000,
            price: 0,
            type: "game"
          },
          {
            title: "99 Nights in the Forest",
            gameName: "99 Nights",
            description: "Sinh tồn 99 đêm trong khu rừng bí ẩn và đầy nguy hiểm.",
            version: "1.0.0",
            category: "Hành Động",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=forest-survival",
            downloadUrl: "https://example.com/download/99-nights",
            features: ["Yếu tố kinh dị nhẹ", "Khám phá thế giới", "Chế tạo vật phẩm"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 2300,
            views: 8900,
            price: 0,
            type: "game"
          },
          {
            title: "Hoby Tales",
            gameName: "Hoby Tales",
            description: "Những câu chuyện cổ tích đầy phép thuật và câu đố.",
            version: "1.3.1",
            category: "Câu Đố",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=fairy-tale",
            downloadUrl: "https://example.com/download/hoby-tales",
            features: ["Cốt truyện hay", "Câu đố thông minh", "Hình ảnh đẹp"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 1100,
            views: 4200,
            price: 0,
            type: "game"
          },
          {
            title: "Pines Peak: Merge Travel Games",
            gameName: "Pines Peak",
            description: "Hợp nhất các vật phẩm để khám phá những vùng đất mới.",
            version: "2.0.4",
            category: "Câu Đố",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=mountain-climb",
            downloadUrl: "https://example.com/download/pines-peak",
            features: ["Lối chơi Merge thú vị", "Nhiều vùng đất mới", "Sự kiện hàng tuần"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 4200,
            views: 15000,
            price: 0,
            type: "game"
          },
          {
            title: "Golfing Jump",
            gameName: "Golfing Jump",
            description: "Chơi golf theo phong cách nhảy cao đầy thử thách.",
            version: "1.0.8",
            category: "Arcade",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=golf-jump",
            downloadUrl: "https://example.com/download/golfing-jump",
            features: ["Vật lý chân thực", "Nhiều sân golf độc đáo", "Dễ chơi khó giỏi"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 1800,
            views: 6700,
            price: 0,
            type: "game"
          },
          {
            title: "Nut Sort Puzzle: Color Sorting",
            gameName: "Nut Sort",
            description: "Sắp xếp các loại hạt theo màu sắc để giải đố.",
            version: "1.4.0",
            category: "Câu Đố",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=nut-puzzle",
            downloadUrl: "https://example.com/download/nut-sort",
            features: ["Rèn luyện trí não", "Nhiều cấp độ khó", "Giao diện đơn giản"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 3100,
            views: 11000,
            price: 0,
            type: "game"
          },
          {
            title: "Bleach Quiz",
            gameName: "Bleach Quiz",
            description: "Thử thách kiến thức của bạn về bộ anime Bleach nổi tiếng.",
            version: "1.0.1",
            category: "Đố Vui",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=anime-quiz",
            downloadUrl: "https://example.com/download/bleach-quiz",
            features: ["Hàng trăm câu hỏi", "Nhiều cấp độ", "Dành cho fan anime"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 900,
            views: 3500,
            price: 0,
            type: "game"
          },
          {
            title: "Survive Lava: Run for Brainzot",
            gameName: "Survive Lava",
            description: "Chạy trốn khỏi dòng nham thạch đang đuổi theo bạn.",
            version: "1.2.5",
            category: "Casual",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=lava-run",
            downloadUrl: "https://example.com/download/survive-lava",
            features: ["Nhịp độ nhanh", "Nhiều nhân vật", "Thử thách phản xạ"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 2700,
            views: 9800,
            price: 0,
            type: "game"
          },
          {
            title: "MetaGolf Zone",
            gameName: "MetaGolf",
            description: "Trải nghiệm chơi golf trong thế giới ảo hiện đại.",
            version: "1.1.0",
            category: "Thể Thao",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=futuristic-golf",
            downloadUrl: "https://example.com/download/metagolf",
            features: ["Đồ họa tương lai", "Nhiều chế độ chơi", "Cạnh tranh toàn cầu"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 1400,
            views: 5200,
            price: 0,
            type: "game"
          },
          {
            title: "Điện thoại đồ chơi kỳ lân",
            gameName: "Unicorn Phone",
            description: "Trò chơi mô phỏng điện thoại đồ chơi kỳ lân cho trẻ em.",
            version: "1.0.3",
            category: "Mô Phỏng",
            imageUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=unicorn-phone",
            downloadUrl: "https://example.com/download/unicorn-phone",
            features: ["Âm thanh vui nhộn", "Màu sắc rực rỡ", "An toàn cho trẻ em"],
            installationGuide: "Tải về và cài đặt trực tiếp.",
            author: adminUser?._id,
            isFeatured: false,
            downloads: 3800,
            views: 14000,
            price: 0,
            type: "game",
            platform: "Android",
            createdAt: "2026-01-01T00:00:00Z"
          }
        ];
        await (Mod as any).insertMany(seedMods);
        }
        const newsCount = await (News as any).countDocuments();
        if (newsCount === 0) {
          const seedNews = [
            {
              title: "Hướng dẫn cài đặt MOD Menu Liên Quân Mobile không khóa acc",
              excerpt: "Tìm hiểu cách cài đặt và sử dụng các bản MOD Menu an toàn nhất hiện nay để leo rank thần tốc.",
              content: "Nội dung chi tiết hướng dẫn cài đặt...",
              category: "Hướng dẫn",
              image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
              author: "Admin",
              views: 1250
            },
            {
              title: "Top 5 bản MOD game hành động hot nhất tháng 3/2026",
              excerpt: "Danh sách những bản MOD được tải nhiều nhất và đánh giá cao nhất bởi cộng đồng game thủ.",
              content: "Nội dung chi tiết top 5 bản MOD...",
              category: "Tin tức",
              image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop",
              author: "Admin",
              views: 890
            }
          ];
          await (News as any).insertMany(seedNews);
          console.log("Successfully seeded news data.");
        }

        console.log("Successfully refreshed and seeded 12 MODs with new data.");
      } catch (err) {
        console.error("Error during admin upgrade or seeding:", err);
      }
      // Start Server ONLY after DB connection
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch(err => {
      console.error("MongoDB connection error details:", err.message);
      // If DB fails, we might still want to start the server for health checks, 
      // but the app will be broken. Let's log it clearly.
      console.error("CRITICAL: Could not connect to MongoDB. The application will not function correctly.");
    });

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/mods", modRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/settings", settingsRoutes);
  app.use("/api/orders", orderRoutes);

  app.get("/sitemap.xml", getSitemap);

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "MOD KLAM API is running" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }
}

startServer();
