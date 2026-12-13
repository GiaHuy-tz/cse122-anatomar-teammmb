# Wireframe & Đặc tả bố cục — Trang "Học theo hệ cơ quan" (Hệ tuần hoàn)

- **Màn hình:** `pages/student-system-view.html`
- **Vai trò:** Sinh viên y khoa mới học (Y1)
- **Mục tiêu:** Quan sát trực quan 8 cơ quan chính của Hệ tuần hoàn trên sơ đồ SVG, đọc tooltip vị trí/chức năng, đánh dấu đã thuộc, ghi chú và làm trắc nghiệm nhanh kèm giải thích.

## 1. Bố cục Desktop (≥ 960px)

```text
+-------------------------------------------------------------------------+
| [Sidebar 248px] | [Topbar: Breadcrumb + Badge Nguồn db.json]            |
|                 +-------------------------------------------------------+
| - Tổng quan     | Học theo hệ cơ quan: Hệ tuần hoàn   [Làm trắc nghiệm] |
| - Học theo hệ*  | [Thanh kiểm thử: Dữ liệu thật | Đang tải | Rỗng | Lỗi]|
| - Trắc nghiệm   | [Chips: Hệ tuần hoàn(8) | Hô hấp | Xương | ...]       |
| - Xem db.json   +--------------------------+----------------------------+
|                 | SƠ ĐỒ SVG HỆ TUẦN HOÀN   | DANH SÁCH 8 CƠ QUAN        |
|                 |  [-][100%][+]            |  [Tìm kiếm] [Lọc thuộc]    |
|                 |  +--------------------+  |  01 Tim          [Đã thuộc]|
|                 |  | (SVG 8 vùng click) |  |  02 ĐM chủ       [Đã thuộc]|
|                 |  |   +--------------+ |  |  03 TM chủ       [Đã thuộc]|
|                 |  |   | Tooltip      | |  |  04 ĐM phổi      [Chưa]    |
|                 |  |   | Vị trí/CN    | |  |  05 TM phổi      [Chưa]    |
|                 |  |   +--------------+ |  |  06 Van tim      [Chưa]    |
|                 |  +--------------------+  |  07 Mạch vành    [Chưa]    |
|                 |  Chú giải màu mạch máu   |  08 Mao mạch     [Chưa]    |
|                 +--------------------------+----------------------------+
|                 | CHI TIẾT CƠ QUAN ĐANG    | GHI CHÚ ÔN TẬP CÁ NHÂN     |
|                 | CHỌN (Vị trí, Chức năng, | (Trạng thái Rỗng / Soạn    |
|                 | Cấu tạo, Mẹo nhớ Y1)     |  và Lưu ghi chú)           |
|                 +--------------------------+----------------------------+
|                 | TRẮC NGHIỆM NHANH KÈM GIẢI THÍCH (6 câu)              |
|                 | Câu hỏi -> 4 đáp án A/B/C/D -> Phản hồi + Giải thích  |
+-----------------+-------------------------------------------------------+
```

## 2. Bố cục Mobile (360px – 600px)

```text
+-------------------------------+
| [≡] Học theo hệ  [db.json]    |
+-------------------------------+
| Hệ tuần hoàn (8 cơ quan)      |
| [Dữ liệu thật|Tải|Rỗng|Lỗi]   |
| [Tuần hoàn(8)] [Hô hấp] ... → |
+-------------------------------+
| Sơ đồ SVG (full width)        |
| [Tooltip xếp dưới sơ đồ]      |
+-------------------------------+
| Chi tiết cơ quan đang chọn    |
+-------------------------------+
| Danh sách 8 cơ quan           |
+-------------------------------+
| Ghi chú ôn tập cá nhân        |
+-------------------------------+
| Trắc nghiệm nhanh + Giải thích|
+-------------------------------+
```
