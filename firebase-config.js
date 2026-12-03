// =========================================================================
// CẤU HÌNH GIÁO VIÊN & FIREBASE (MIỄN PHÍ)
// =========================================================================

// 1. MÃ PIN ĐĂNG NHẬP GIÁO VIÊN (dùng để mở quyền Tạo Quiz, xem Mã QR & Bảng điểm)
// Bạn nên đổi mã PIN này trước khi đưa lên GitHub công khai.
window.__teacher_pin = "giaovien123";

// 2. CẤU HÌNH FIREBASE (TÙY CHỌN)
// Mặc định: Lưu cục bộ trên trình duyệt; mã QR tự động nhúng nội dung đề
// để học sinh quét trên điện thoại vẫn làm được bài ngay.
//
// Nếu muốn thu bảng điểm từ điện thoại học sinh về máy giáo viên theo thời gian thực:
// 1. Tạo dự án miễn phí tại https://console.firebase.google.com/
// 2. Bật Authentication (Anonymous) và Firestore Database.
// 3. Bỏ comment đoạn dưới và dán thông tin firebaseConfig của bạn vào:
// =========================================================================

/*
window.__app_id = "eduquiz-pro";
window.__firebase_config = JSON.stringify({
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
});
*/
