# AnatomAR — Website hỗ trợ dạy và học giải phẫu trực quan (CSE122 · Nhóm 03)

> **Mã nhiệm vụ:** `TASK-01` · **Người phụ trách:** Hoàng Huy (SV3)  
> **Repository:** `https://github.com/GiaHuy-tz/cse122-anatomar-teammmb`

## 1. Cấu trúc kho mã nguồn chuẩn (§20)

```text
project-root/
├── README.md
├── index.html
├── docs/
│   ├── project-proposal.md
│   ├── screen-list.md
│   ├── team-assignment.md
│   └── ai-usage-report.md
├── design/
│   ├── figma-link.txt
│   └── mockups/
│       └── wireframe-student-system-view.md
├── pages/
│   └── student-system-view.html
├── assets/
│   ├── images/
│   ├── icons/
│   ├── data/
│   └── organ-svg/
│       └── circulatory-system.svg
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── api.js
│   └── modules/
│       └── circulatory-svg.js
└── db.json  (mock API – JSON Server / MockAPI)
```

## 2. Chiến lược nhánh Git & quy trình Pull Request

- **`main`**: Nhánh phát hành ổn định, chỉ nhận merge từ `dev`.
- **`dev`**: Nhánh tích hợp chung của nhóm. Mọi PR tính năng mở vào `dev`.
- **`feature/<ma-task>-<mo-ta-ngan>`**: Nhánh phát triển từng lát cắt dọc (TASK-01: `feature/task-01-repo-cse122-anatomar-team03-nhanh`).

```bash
git checkout dev
git pull origin dev
git checkout -b feature/task-xx-ten-nhiem-vu
# ... code & kiểm thử ...
git add .
git commit -m "feat(task-xx): mô tả ngắn gọn thay đổi"
git push -u origin feature/task-xx-ten-nhiem-vu
```

## 3. Hướng dẫn chạy cục bộ với `db.json`

### Cách 1: PowerShell (không cần Node.js)
```powershell
powershell -ExecutionPolicy Bypass -File scripts/serve.ps1
```
Mở trình duyệt tại: `http://localhost:5500/pages/student-system-view.html`

### Cách 2: Chạy cùng `json-server` (Mock REST API thật)
```bash
# Terminal 1: Mock API cổng 3000
npx json-server --watch db.json --port 3000

# Terminal 2: Mở web tĩnh (Live Server hoặc http-server)
npx http-server . -p 5500 -c-1
```
Khi `json-server` đang chạy tại `http://localhost:3000`, `js/api.js` tự động đọc/ghi qua REST API (`GET /systems`, `GET /organs`, `PATCH /organs/:id`, `GET /quizzes`, `POST/PATCH/DELETE /notes`). Nếu không bật `json-server`, ứng dụng tự động fallback sang `fetch('../db.json')` và lưu thay đổi cục bộ vào `localStorage`.

## 4. Lát cắt dọc TASK-01: Trang "Học theo hệ cơ quan" (Hệ tuần hoàn)

- **8 cơ quan chính trong `db.json`**: Tim (*Cor*), Động mạch chủ (*Aorta*), Tĩnh mạch chủ trên & dưới (*Vena cava superior & inferior*), Động mạch phổi (*Truncus & Arteria pulmonalis*), Tĩnh mạch phổi (*Venae pulmonales*), Hệ thống van tim (*Valvae cordis*), Hệ mạch vành (*Arteriae coronariae*), Hệ mao mạch ngoại vi (*Vasa capillaria*).
- **Trực quan hóa cho SV Y1**: Sơ đồ SVG tô sáng 8 cơ quan, phóng to/thu nhỏ, tooltip vị trí & chức năng, thẻ học liệu chi tiết kèm mẹo nhớ lâm sàng, ghi chú cá nhân và bộ 6 câu trắc nghiệm nhanh kèm giải thích.
- **Đủ 3 trạng thái bắt buộc**: Đang tải (`skeleton`), Rỗng (`empty`), Lỗi (`error` kèm nút thử lại).
- **Responsive & a11y**: Tương thích mượt tới **360px**, điều hướng bàn phím `Tab` + `Enter`/`Space`, `skip-link`, `aria-live="polite"`.
