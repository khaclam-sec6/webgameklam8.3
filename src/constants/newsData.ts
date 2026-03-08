export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Cập nhật bản MOD GTA V mới nhất với đồ họa 4K & Ray Tracing",
    excerpt: "Bản MOD này mang đến trải nghiệm hình ảnh chưa từng có cho người chơi GTA V trên PC với công nghệ Ray Tracing tiên tiến...",
    content: `
      <p>Cộng đồng MOD game vừa đón nhận một tin vui cực lớn khi bản MOD đồ họa "NaturalVision Evolved" vừa tung ra bản cập nhật mới nhất cho GTA V. Đây không chỉ là một bản nâng cấp thông thường, mà là một cuộc cách mạng về hình ảnh cho tựa game đã hơn 10 năm tuổi này.</p>
      
      <h3>Những điểm nổi bật trong bản cập nhật:</h3>
      <ul>
        <li>Hỗ trợ công nghệ Ray Tracing thời gian thực cho phản chiếu và đổ bóng.</li>
        <li>Hệ thống thời tiết được làm lại hoàn toàn với độ chi tiết cực cao.</li>
        <li>Texture 4K cho hầu hết các bề mặt trong game từ mặt đường đến các tòa nhà.</li>
        <li>Cải thiện hiệu năng đáng kể nhờ tối ưu hóa mã nguồn.</li>
      </ul>

      <p>Theo chia sẻ từ tác giả, bản MOD này đã mất hơn 2 năm để phát triển và hoàn thiện. Người chơi sẽ cảm nhận được sự khác biệt rõ rệt ngay từ những giây đầu tiên bước vào thế giới Los Santos. Ánh nắng xuyên qua kẽ lá, những vũng nước sau cơn mưa phản chiếu ánh đèn neon rực rỡ của thành phố về đêm...</p>

      <p>Để cài đặt bản MOD này, người chơi cần có một cấu hình PC tương đối mạnh mẽ, đặc biệt là card đồ họa hỗ trợ Ray Tracing như dòng RTX của NVIDIA hoặc RX của AMD. Ngoài ra, việc sao lưu dữ liệu game trước khi cài đặt là vô cùng cần thiết để tránh các lỗi không mong muốn.</p>
    `,
    date: "04/03/2026",
    author: "Admin Klam",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop",
    category: "Cập nhật"
  },
  {
    id: 2,
    title: "Top 10 bản MOD Minecraft đáng chơi nhất năm 2026",
    excerpt: "Khám phá những bản MOD thay đổi hoàn toàn cách bạn chơi Minecraft, từ sinh tồn đến xây dựng và khám phá vũ trụ...",
    content: `
      <p>Minecraft vẫn luôn là mảnh đất màu mỡ cho các nhà phát triển MOD. Năm 2026 chứng kiến sự bùng nổ của các bản MOD mang tính đột phá, không chỉ mở rộng nội dung mà còn thay đổi cả cơ chế cốt lõi của trò chơi.</p>

      <h3>Danh sách 10 bản MOD nổi bật:</h3>
      <ol>
        <li><strong>Aether III:</strong> Bản cập nhật lớn nhất cho thế giới thiên đường huyền thoại.</li>
        <li><strong>Create: Full Steam:</strong> Mang cơ chế máy móc và tự động hóa lên một tầm cao mới.</li>
        <li><strong>Alex's Mobs:</strong> Thêm hàng trăm loài sinh vật mới với AI thông minh.</li>
        <li><strong>Twilight Forest 2.0:</strong> Hành trình khám phá khu rừng vĩnh cửu với các boss mới.</li>
        <li><strong>Better Combat:</strong> Làm lại hệ thống chiến đấu mượt mà như các game hành động hiện đại.</li>
      </ol>

      <p>Mỗi bản MOD đều mang lại một phong cách chơi riêng biệt. Nếu bạn là người yêu thích sự sáng tạo và máy móc, "Create" chắc chắn là lựa chọn không thể bỏ qua. Còn nếu bạn muốn một cuộc phiêu lưu đầy thử thách, "Twilight Forest" sẽ không làm bạn thất vọng.</p>

      <p>Việc kết hợp các bản MOD này lại với nhau thông qua các Modpack cũng đang là xu hướng mạnh mẽ, giúp người chơi có một trải nghiệm đồng nhất và ổn định hơn.</p>
    `,
    date: "02/03/2026",
    author: "Mod Master",
    image: "https://images.unsplash.com/photo-1605898399783-a8338b3f9d47?q=80&w=1000&auto=format&fit=crop",
    category: "Xếp hạng"
  },
  {
    id: 3,
    title: "Hướng dẫn cài đặt MOD cho người mới bắt đầu (2026)",
    excerpt: "Bạn mới làm quen với việc MOD game? Đừng lo, bài viết này sẽ hướng dẫn bạn từng bước một cách an toàn nhất...",
    content: `
      <p>MOD game là một cách tuyệt vời để làm mới trò chơi yêu thích của bạn. Tuy nhiên, với những người mới bắt đầu, quá trình này có thể trông khá phức tạp và đáng sợ. Bài viết này sẽ giúp bạn vượt qua rào cản đó.</p>

      <h3>Các bước cơ bản để MOD game an toàn:</h3>
      <ol>
        <li><strong>Sao lưu dữ liệu (Backup):</strong> Đây là bước quan trọng nhất. Luôn copy thư mục game của bạn ra một nơi an toàn trước khi thay đổi bất cứ thứ gì.</li>
        <li><strong>Tìm nguồn uy tín:</strong> Chỉ tải MOD từ các trang web nổi tiếng như MOD KLAM, Nexus Mods hoặc CurseForge để tránh virus.</li>
        <li><strong>Sử dụng Mod Manager:</strong> Các công cụ như Vortex, Mod Organizer 2 hoặc CurseForge App sẽ giúp bạn quản lý và cài đặt MOD dễ dàng hơn nhiều.</li>
        <li><strong>Đọc kỹ hướng dẫn (Readme):</strong> Mỗi bản MOD thường có yêu cầu riêng về phiên bản game hoặc các MOD hỗ trợ khác.</li>
      </ol>

      <p>Đừng nản lòng nếu lần đầu tiên cài đặt bị lỗi. Đó là một phần của quá trình học hỏi. Hãy bắt đầu với những bản MOD đơn giản trước khi thử sức với các bản MOD thay đổi toàn bộ game (Total Conversion).</p>

      <p>Nếu gặp khó khăn, đừng ngần ngại đặt câu hỏi trong cộng đồng MOD KLAM của chúng tôi. Các thành viên luôn sẵn sàng hỗ trợ bạn!</p>
    `,
    date: "28/02/2026",
    author: "Support Team",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    category: "Hướng dẫn"
  }
];
