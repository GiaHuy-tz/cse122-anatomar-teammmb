# AnatomAR — Website hỗ trợ dạy và học giải phẫu trực quan (CSE122 · Nhóm 03)

> **Mã nhiệm vụ khởi tạo:** `TASK-01` · **Người phụ trách:** Hoàng Huy (SV3)  
> **Repository:** `https://github.com/GiaHuy-tz/cse122-anatomar-teammmb`

## 1. Giới thiệu đề tài

**AnatomAR** là nền tảng học giải phẫu trực quan dành cho sinh viên y khoa mới học (Y1) và giảng viên môn Giải phẫu, kết hợp 4 trụ cột trực quan:

1. **Sơ đồ cơ thể SVG tương tác** (tô sáng theo cơ quan, tooltip vị trí & chức năng).
2. **Mô hình cơ quan trực quan** (chi tiết cấu tạo & mẹo nhớ lâm sàng).
3. **Trắc nghiệm nhanh kèm giải thích** tức thì sau khi chọn đáp án.
4. **Thẻ ghi nhớ & ghi chú cá nhân** theo từng cơ quan.

## 2. Cấu trúc thư mục chuẩn (§20)

```text
cse122-anatomar-teammmb/
├─ index.html                                 # Cổng vào ứng dụng AnatomAR
├─ package.json                               # Scripts chạy Mock API (json-server) & server cục bộ
├─ .gitignore                                 # Quy tắc loại trừ tệp tạm và video nặng
├─ README.md                                  # Tài liệu dự án, quy ước Git/PR và hướng dẫn chạy
├─ .github/
│  └─ PULL_REQUEST_TEMPLATE.md                # Mẫu Pull Request kèm Checklist lát cắt dọc
├─ data/
│  └─ db.json                                 # Cơ sở dữ liệu mock chuẩn REST (systems, organs, quizzes, notes)
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css                           # Design tokens AnatomAR (--brand #0e7c6b, --accent #ff7a59, ...)
│  │  ├─ layout.css                           # App shell (sidebar, topbar, drawer responsive tới 360px, a11y)
│  │  └─ system-view.css                      # Styles màn hình Học theo hệ cơ quan (SVG, tooltip, quiz, states)
│  ├─ js/
│  │  ├─ api.js                               # Tầng gọi Mock API (ưu tiên json-server :3000, fallback data/db.json)
│  │  ├─ circulatory-svg.js                   # Sơ đồ SVG Hệ tuần hoàn (8 cơ quan chính) tương tác + tô sáng
│  │  └─ student-system-view.js               # Controller trang Học theo hệ cơ quan (3 trạng thái, ghi chú, quiz)
│  └─ img/                                    # Tài nguyên ảnh tĩnh
├─ pages/
│  └─ student-system-view.html                # Màn hình lát cắt dọc TASK-01: Học theo hệ cơ quan (Hệ tuần hoàn)
├─ scripts/
│  └─ serve.ps1                               # Máy chủ HTTP cục bộ bằng PowerShell (không cần Node/Python)
└─ docs/
   ├─ wireframe-student-system-view.md        # Wireframe & đặc tả bố cục màn hình Học theo hệ cơ quan
   └─ obs-recording-guide.md                  # Kịch bản quay video OBS SV3-01-repo-cse122-anatomar-team03-nhanh.mp4
```

## 3. Chiến lược nhánh Git & quy trình Pull Request

- **`main`**: Nhánh phát hành ổn định, chỉ nhận merge từ `dev` khi hoàn tất mốc bàn giao.
- **`dev`**: Nhánh tích hợp chung của nhóm. Mọi PR tính năng đều mở vào `dev`.
- **`feature/<ma-task>-<mo-ta-ngan>`**: Nhánh phát triển từng lát cắt dọc.
  - Ví dụ TASK-01: `feature/task-01-repo-cse122-anatomar-team03-nhanh`

### Quy trình chuẩn cho thành viên
```bash
git checkout dev
git pull origin dev
git checkout -b feature/task-xx-ten-nhiem-vu
# ... code, test 3 trạng thái, responsive 360px, a11y ...
git add .
git commit -m "feat(task-xx): mô tả ngắn gọn thay đổi"
git push -u origin feature/task-xx-ten-nhiem-vu
# Mở Pull Request vào nhánh dev, dán link video OBS và chờ duyệt + merge
```

## 4. Hướng dẫn chạy cục bộ với `data/db.json`

### Cách 1: Chạy ngay trên Windows bằng PowerShell (không cần cài Node.js)
```powershell
powershell -ExecutionPolicy Bypass -File scripts/serve.ps1
```
Mở trình duyệt tới: `http://localhost:5500/pages/student-system-view.html`

### Cách 2: Chạy cùng `json-server` (Mock REST API thật)
```bash
# Terminal 1: Khởi chạy Mock API trên cổng 3000
npm run api
# (tương đương: npx json-server --watch data/db.json --port 3000)

# Terminal 2: Khởi chạy web tĩnh trên cổng 5500
npm run serve
```
Khi `json-server` đang chạy tại `http://localhost:3000`, ứng dụng tự động kết nối và đọc/ghi trực tiếp qua REST API (`GET /systems`, `GET /organs`, `PATCH /organs/:id`, `GET /quizzes`, `POST/PATCH/DELETE /notes`). Nếu không bật `json-server`, ứng dụng tự động fallback sang `fetch('../data/db.json')` và lưu thay đổi cục bộ vào `localStorage`.

## 5. Lát cắt dọc TASK-01: Học theo hệ cơ quan (Hệ tuần hoàn)

- **8 cơ quan chính trong `data/db.json`**:
  1. Tim (*Cor*)
  2. Động mạch chủ (*Aorta*)
  3. Tĩnh mạch chủ trên & dưới (*Vena cava superior & inferior*)
  4. Động mạch phổi (*Truncus & Arteria pulmonalis*)
  5. Tĩnh mạch phổi (*Venae pulmonales*)
  6. Hệ thống van tim (*Valvae cordis*)
  7. Hệ mạch vành (*Arteriae coronariae*)
  8. Hệ mao mạch ngoại vi (*Vasa capillaria*)
- **Trực quan hóa cho SV Y1**: Sơ đồ SVG tô sáng 8 cơ quan, phóng to/thu nhỏ, tooltip vị trí/chức năng, thẻ học liệu chi tiết + mẹo nhớ lâm sàng, ghi chú cá nhân và bộ 6 câu trắc nghiệm nhanh kèm giải thích.
- **Đủ 3 trạng thái bắt buộc**:
  - **Đang tải (Loading)**: Skeleton shimmer khi gọi `db.json` (hoặc bật nút **Đang tải** / `?state=loading`).
  - **Rỗng (Empty)**: Chuyển sang hệ chưa có học liệu (VD: Hệ hô hấp), lọc tìm kiếm không có kết quả, cơ quan chưa có ghi chú (hoặc bật nút **Rỗng** / `?state=empty`).
  - **Lỗi (Error)**: Khi API lỗi hoặc bật nút **Lỗi mạng** / `?state=error`, kèm nút **Thử tải lại dữ liệu**.
- **Responsive & a11y**: Tương thích mượt tới màn hình **360px** (không tràn ngang, menu trượt mobile, vùng chạm ≥ 44px), skip-link, `aria-live="polite"`, điều hướng bàn phím `Tab` + `Enter`/`Space` trên toàn bộ cơ quan SVG và nút đáp án.

## 6. Phân công nhóm 03

| Thành viên | Vai trò | Phạm vi chính |
|---|---|---|
| SV1 | Frontend / UI | Khách (1–3), Sinh viên (4, 5, 8), Đăng nhập, Đăng ký |
| SV2 | Frontend / Admin | Sinh viên (6, 7), Quản trị (14–16), Quên mật khẩu, Hồ sơ |
| SV3 (Hoàng Huy) | Repo / Lead TASK-01 & Teacher | Khung repo §20 + nhánh + README + TASK-01, Giảng viên (9–13), Cài đặt, Thông báo, 403/404 |
