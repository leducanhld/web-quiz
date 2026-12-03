# EduQuiz Pro - Hệ thống Trắc nghiệm Trực tuyến Miễn phí

Website được xây dựng từ mã nguồn `ng_d_ng_t_o_l_m_quiz_tr_c_tuy_n.tsx` dưới dạng ứng dụng web tĩnh (không cần cài Node.js hay bước build).

## Tính năng chính
- **Làm bài thi (Học sinh):** Chọn đề mẫu hoặc tìm theo mã đề, nhập Họ tên & Lớp, đếm ngược thời gian tự động nộp bài, cảnh báo rời tab, chấm điểm tự động và xem lại chi tiết đáp án đúng/sai.
- **Tạo Quiz (Giáo viên):** Soạn đề trắc nghiệm 4 lựa chọn A/B/C/D, cài thời gian làm bài, bật/tắt xáo trộn câu hỏi, sao chép mã đề và quản lý ngân hàng đề.
- **Bảng điểm & Thống kê:** Lọc theo bài kiểm tra, xếp hạng điểm từ cao đến thấp, thống kê lượt nộp, điểm trung bình, điểm cao nhất và số lượt chuyển tab.
- **Tự động lưu trữ:** Chạy ngay với `localStorage` (đồng bộ giữa các tab trên cùng trình duyệt) và hỗ trợ nâng cấp lên **Firebase (gói miễn phí)** khi cần đồng bộ nhiều thiết bị.

## Cách chạy trên máy tính
Mở terminal tại thư mục dự án và chạy:
```powershell
python -m http.server 8080
```
Sau đó mở trình duyệt vào địa chỉ `http://localhost:8080`.

## Cách đưa lên mạng miễn phí (không cần server riêng)
Vì đây là web tĩnh (`index.html` + `firebase-config.js`), bạn có thể đưa lên mạng miễn phí trong vài phút bằng một trong các cách sau:
1. **Netlify Drop (Nhanh nhất):** Truy cập `https://app.netlify.com/drop` và kéo thả cả thư mục `eduquiz-pro` vào.
2. **GitHub Pages:** Đẩy thư mục lên GitHub repo công khai → **Settings → Pages → Deploy from a branch**.
3. **Cloudflare Pages / Vercel:** Kết nối repo hoặc tải trực tiếp thư mục tĩnh lên.

## Kết nối Firebase miễn phí (tùy chọn cho nhiều máy cùng thi)
Mở file `firebase-config.js` và điền thông tin `firebaseConfig` từ Firebase Console (gói Spark miễn phí, bật **Authentication → Anonymous** và **Firestore Database**).
