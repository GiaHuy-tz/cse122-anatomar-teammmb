# Wireframe — Trang "Học theo hệ cơ quan" (Hệ tuần hoàn)

- **Tệp thực thi:** `pages/student-system-view.html`
- **Vai trò:** Sinh viên y khoa mới học (Y1)

## Bố cục Desktop (≥ 960px)
- Sidebar trái (`248px`): điều hướng nhanh, link xem `db.json`, thông tin sinh viên.
- Topbar trên: breadcrumb + badge nguồn dữ liệu (`db.json` / `json-server`).
- Thanh kiểm thử 3 trạng thái: `Dữ liệu thật (db.json)` · `Đang tải` · `Rỗng` · `Lỗi mạng`.
- Cột trái: Sơ đồ SVG Hệ tuần hoàn 8 cơ quan (tô sáng + zoom + tooltip vị trí/chức năng) & thẻ chi tiết cơ quan đang chọn.
- Cột phải: Danh sách 8 cơ quan (tìm kiếm + lọc đã thuộc/chưa thuộc) & ghi chú cá nhân.
- Dưới cùng: Trắc nghiệm nhanh kèm giải thích tức thì (6 câu).

## Bố cục Mobile (360px – 600px)
- Xếp dọc 1 cột hoàn toàn, không tràn ngang.
- Sidebar chuyển thành menu trượt (nút hamburger ≥ 44×44px).
- Tooltip tự động xếp gọn dưới sơ đồ SVG để không che vùng chạm.
