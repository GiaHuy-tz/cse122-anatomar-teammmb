# Kịch bản quay video OBS — TASK-01

- **Tên tệp video:** `SV3-01-repo-cse122-anatomar-team03-nhanh.mp4`
- **Thời lượng gợi ý:** 2 – 3 phút (Full HD 1080p, 30fps)

## Các cảnh cần quay lần lượt

1. **Giới thiệu Repo & Nhánh Git (20s)**
   - Mở VS Code / Terminal tại thư mục dự án, chạy `git branch -a` cho thấy đủ 3 nhánh: `main`, `dev`, `feature/task-01-repo-cse122-anatomar-team03-nhanh`.
   - Mở cây thư mục chuẩn §20 và lướt qua `README.md` + `data/db.json`.

2. **Chạy thật với `data/db.json` (45s)**
   - Chạy `powershell -ExecutionPolicy Bypass -File scripts/serve.ps1` (hoặc `npm run api` + Live Server).
   - Mở `http://localhost:5500/pages/student-system-view.html`.
   - Chỉ vào badge `Nguồn: data/db.json (mock)` (hoặc `json-server`).
   - Bấm lần lượt 3–4 cơ quan trên **sơ đồ SVG** (Tim, Động mạch chủ, Động mạch phổi, Hệ mao mạch) cho thấy hiệu ứng tô sáng, tooltip vị trí/chức năng cập nhật tức thì và phóng to/thu nhỏ sơ đồ.
   - Đánh dấu "Đã thuộc" cho 1 cơ quan và thêm 1 ghi chú cá nhân.

3. **Trắc nghiệm nhanh kèm giải thích (30s)**
   - Cuộn xuống mục **Trắc nghiệm nhanh kèm giải thích**.
   - Chọn 1 đáp án đúng và 1 đáp án sai (ở câu tiếp theo) để chứng minh phản hồi màu sắc + giải thích giải phẫu + mẹo nhớ.

4. **Chứng minh đủ 3 trạng thái Tải / Rỗng / Lỗi (25s)**
   - Bấm nút **Đang tải** trên thanh kiểm thử → thấy skeleton shimmer.
   - Bấm nút **Rỗng** (hoặc chọn chip **Hệ hô hấp**) → thấy màn hình trạng thái rỗng có nút quay lại.
   - Bấm nút **Lỗi mạng** → thấy thông báo lỗi rõ ràng và bấm **Thử tải lại dữ liệu** để hồi phục dữ liệu thật.

5. **Responsive 360px & a11y cơ bản (25s)**
   - Mở DevTools (`F12` → Toggle Device Toolbar) chọn chiều rộng **360 × 800**.
   - Cuộn từ đầu tới cuối chứng minh không tràn ngang, mở/đóng menu hamburger.
   - Nhấn phím `Tab` liên tục qua các cơ quan SVG và nhấn `Enter` để chứng minh điều hướng bàn phím (a11y).
