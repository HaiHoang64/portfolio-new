# Personal Portfolio | Data Analytics & Automation Engineer

Trang web portfolio cá nhân được thiết kế dành cho Kỹ sư Dữ liệu và Tự động hóa Vận hành (Analytics & Automation Engineer) trong ngành sản xuất bàn chải đánh răng hàng đầu thế giới (Colgate-style).

## 🚀 Đặc Điểm Nổi Bật (Features)
*   **Aesthetics hiện đại:** Giao diện Tech-Modern Bright Mode sử dụng tông màu *Future & Energy* (Electric Blue, Vibrant Lime Green, Cyan) tạo ấn tượng chuyên nghiệp, năng động.
*   **Business Impact Matrix:** Tập trung làm nổi bật các con số tác động thực chiến đối với vận hành xuất sắc (OpEx savings, FTE optimization, Scrap Rate reduction, OEE protection).
*   **Mermaid.js Realtime Architecture Diagrams:** Các sơ đồ luồng đi của dữ liệu SAP ERP, Python ETL, BigQuery và Chatbot được dựng tự động trực tiếp bằng SVG vector sắc nét khi người dùng click xem chi tiết.
*   **Interactive Data Pipeline:** Đồ họa vector chuyển động (SVG/CSS Keyframe animations) mô tả dòng chảy dữ liệu sản xuất tại Hero section.
*   **Form liên hệ tự động:** Tích hợp API Web3Forms nhận email trực tiếp không cần Backend riêng, cùng với hiệu ứng Success Card cao cấp.

## 🛠️ Công Nghệ Sử Dụng (Tech Stack)
*   **Core:** HTML5 & Vanilla CSS3 (Sử dụng CSS variables, Grid, Flexbox và Custom Keyframes).
*   **Typography:** 'Be Vietnam Pro' (Tiêu đề) & 'Inter' (Nội dung) tải qua Google Fonts.
*   **Scripting:** Vanilla ES6+ JS (Không dependencies, tải Lucide Icons và Mermaid.js qua CDN).

## 📁 Sơ Đồ Mã Nguồn (Directory Map)
*   `index.html` - Mã nguồn trang chủ, chứa cấu trúc thẻ HTML5 ngữ nghĩa và form liên hệ.
*   `style.css` - Định nghĩa biến token màu sắc, hiệu ứng glow, glassmorphism và responsive media queries.
*   `script.js` - Điều khiển scroll, menu di động, logic Web3Forms và luồng vẽ sơ đồ Mermaid.
*   `avatar.png` - Ảnh chân dung phong cách Flat Tech-Modern do AI khởi tạo.
*   `.agents/AGENTS.md` - Quy tắc và chỉ dẫn ràng buộc kỹ thuật dành riêng cho các trợ lý AI (không chỉnh sửa cấu trúc dự án).

## 💻 Cách Chạy Cục Bộ (Running Locally)
Dự án được viết hoàn toàn bằng HTML/CSS/JS tĩnh, bạn có thể chạy bằng các cách sau:
1.  **Cách đơn giản:** Click đúp trực tiếp vào tệp `index.html` trên máy tính để mở trên Chrome/Edge.
2.  **Cách tối ưu (Dùng Local Server):** Để các API và sơ đồ tải ổn định nhất, hãy chạy một web server cục bộ trong thư mục dự án:
    *   *Nếu có Python:* Chạy lệnh `python -m http.server 8000`
    *   *Nếu có Node.js:* Chạy lệnh `npx serve .`
    *   Sau đó mở trình duyệt truy cập: `http://localhost:8000` hoặc `http://localhost:3000`

## ☁️ Hướng Dẫn Deploy Lên Vercel (Deployment)
1.  Đăng tải toàn bộ thư mục code lên một kho lưu trữ **GitHub** cá nhân của bạn (ví dụ: `my-portfolio`).
2.  Truy cập [Vercel.com](https://vercel.com/) và kết nhập repository đó.
3.  Vercel sẽ tự động phát hiện đây là một static web. Nhấn **Deploy** và trang web của bạn sẽ hoạt động trực tiếp sau vài giây.
