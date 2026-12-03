# EduQuiz Pro - Hệ thống Trắc nghiệm Trực tuyến qua Mã QR

Website tạo đề thi trắc nghiệm có **mã QR riêng cho từng đề**, **chỉ giáo viên được quyền tạo đề và xem bảng điểm**, học sinh quét mã QR để vào làm bài ngay.

## Luồng hoạt động
- **Học sinh (Mặc định):** Mở web chỉ thấy cổng vào thi bằng cách quét mã QR (Camera trên web hoặc app Camera điện thoại/Zalo) hoặc nhập mã đề. Sau khi làm bài xong sẽ được chấm điểm tự động và xem lại chi tiết đáp án.
- **Giáo viên:** Bấm nút **Giáo viên** ở góc trên bên phải và nhập mã PIN để mở quyền:
  - Tạo & quản lý đề thi (mỗi đề tự động sinh một **mã QR riêng**, hỗ trợ phóng to, tải ảnh `.PNG`, in hoặc sao chép link).
  - Xem **Bảng điểm**, thống kê gian lận chuyển tab và xuất file Excel (CSV).

## Cấu hình Mã PIN Giáo viên & Firebase
Mở tệp `firebase-config.js`:
- Đổi `window.__teacher_pin` (mặc định là `"giaovien123"`) thành mã bí mật của riêng bạn trước khi chia sẻ công khai.
- Ở chế độ mặc định (không cần Firebase), mã QR tự động nén nội dung đề thi vào đường link (`?d=...`) để học sinh quét trên điện thoại vẫn mở đề thi được ngay.
- Nếu muốn thu bảng điểm từ điện thoại học sinh về máy giáo viên theo thời gian thực, hãy dán `firebaseConfig` miễn phí vào `firebase-config.js`.
