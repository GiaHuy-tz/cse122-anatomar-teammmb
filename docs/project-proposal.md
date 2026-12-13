# Đề xuất dự án (Project Proposal) — AnatomAR

- **Môn học:** CSE122 — Công nghệ Web
- **Nhóm thực hiện:** Nhóm 03 (AnatomAR)
- **Đối tượng mục tiêu:** Sinh viên y khoa năm nhất (Y1) mới học giải phẫu và giảng viên bộ môn Giải phẫu.

## 1. Bối cảnh & bài toán
Học giải phẫu truyền thống qua sách giấy khiến sinh viên Y1 khó hình dung vị trí tương đối giữa các cơ quan, dễ nhầm lẫn hướng dòng chảy (như động mạch phổi vs tĩnh mạch phổi) và thiếu bài tập tự kiểm tra tức thì.

## 2. Giải pháp đề xuất — AnatomAR
Xây dựng website hỗ trợ dạy và học giải phẫu theo 4 phương pháp trực quan:
1. **Sơ đồ cơ thể SVG tương tác** (tô sáng cơ quan, tooltip vị trí & chức năng).
2. **Mô hình cơ quan trực quan** (chi tiết cấu tạo & mẹo nhớ lâm sàng).
3. **Trắc nghiệm ghi nhớ nhanh kèm giải thích** tức thì.
4. **Thẻ ghi nhớ (Flashcards) & ghi chú cá nhân**.

## 3. Phạm vi kỹ thuật
- **Frontend:** HTML5 ngữ nghĩa, CSS3 tách riêng (`css/style.css`, `css/responsive.css`), JavaScript thuần (`js/main.js`, `js/api.js`, `js/modules/`).
- **Mock API:** `db.json` chạy với `json-server` hoặc MockAPI.
- **Chất lượng:** Đủ 3 trạng thái tải / rỗng / lỗi, responsive tới 360px, a11y cơ bản.
