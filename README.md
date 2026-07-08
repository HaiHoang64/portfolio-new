# Personal Portfolio | Factory Data Analytics & Automation Engineer

Trang web portfolio cá nhân được thiết kế theo chuẩn phân khúc sản xuất FMCG cao cấp (Colgate-Style) dành cho Kỹ sư Dữ liệu và Tự động hóa Vận hành (Analytics & Automation Engineer).

## 🚀 Đặc Điểm Kiến Trúc Nổi Bật (Features)
*   **Single Source of Truth (SSOT) Architecture:** Toàn bộ nội dung biểu mẫu, các thẻ phân tầng STAR, và sơ đồ mã Mermaid.js được quản lý tập trung hoàn toàn tại một mảng dữ liệu duy nhất trong file `script.js`. HTML đóng vai trò khung hiển thị động, loại bỏ triệt để hiện tượng trùng lặp code và hỗ trợ cập nhật dữ liệu cực kỳ dễ dàng.
*   **Văn Phong Kiểm Soát Sản Xuất Thực Chiến:** Nội dung tập trung mô tả 5 dự án cốt lõi liên quan tới cải tiến chỉ số OEE, kiểm tra WIP xưởng Ép nhựa cán (IM) / Cắm lông (TE), tự động hóa Master Data Hub từ SAP ERP, và thiết lập luồng báo cáo điều hành Daily SDM 10 AM.
*   **Realtime Architecture Diagrams:** Sơ đồ kiến trúc được dựng trực tiếp qua cổng API của Mermaid.js dưới dạng vector sắc nét, tự động tải khi click xem chi tiết từng dự án.
*   **Form Kết Nối API Thật:** Form liên hệ được tích hợp bất đồng bộ (`async/await fetch`) truyền dữ liệu trực tiếp về Web3Forms API mà không bị xung đột tải trang.

## 🛠️ Công Nghệ Sử Dụng (Tech Stack)
*   **Core UI:** HTML5 & Vanilla CSS3 (Custom Variables, CSS Grid, Flexbox, Keyframes Animation).
*   **Typography:** 'Be Vietnam Pro' & 'Inter' (Google Fonts).
*   **Core Logic:** Vanilla ES6+ Javascript (Không dependencies, xử lý Event Delegation để render DOM động).

## 📁 Sơ Đồ Mã Nguồn (Directory Map)
*   `index.html` - Khung cấu trúc trang chủ (Đã dọn sạch text dự án thô, chuyển sang cơ chế nhận data động).
*   `script.js` - Nơi nắm giữ toàn bộ "Nguồn dữ liệu duy nhất" (Project Array Master), điều khiển render giao diện, xử lý form API Web3Forms và điều phối vẽ sơ đồ Mermaid.
*   `style.css` - Thiết lập hệ thống biến màu sắc Token, xử lý hiệu ứng Glow và Responsive lưới đa thiết bị.

## 💻 Cách Vận Hành Cục Bộ (Running Locally)
Do dự án sử dụng các module kết xuất động trực tiếp thông qua trình dịch, bạn nên chạy bằng Local Server để đảm bảo các tiến trình API hoạt động ổn định nhất:
*   *Nếu máy có Python:* Chạy lệnh `python -m http.server 8000`
*   *Nếu máy có Node.js:* Chạy lệnh `npx serve .`
*   Sau đó mở trình duyệt truy cập địa chỉ được cấp (Ví dụ: `http://localhost:8000`).