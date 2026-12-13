# Tài liệu Mock REST API — `db.json` & JSON Server (TASK-03)

- **Người phụ trách:** Kiên
- **Nhánh:** `feature/task-03-db-json-8-entity-5-8-ban-ghi-giai`
- **Tệp dữ liệu:** `db.json` (tại thư mục gốc theo §20)

## 1. Tổng quan 8 Entity × 5–8 bản ghi Giải phẫu

| # | Entity (Endpoint) | Số bản ghi | Mục đích sử dụng trong AnatomAR |
|---:|---|---:|---|
| 1 | `/systems` | 8 | 8 hệ cơ quan (Tuần hoàn, Hô hấp, Xương, Tiêu hóa, Thần kinh, Bài tiết, Nội tiết, Cơ) |
| 2 | `/organs` | 8 | 8 cơ quan chính Hệ tuần hoàn kèm vị trí, chức năng, cấu tạo, mẹo nhớ Y1, `svgId` |
| 3 | `/quizzes` | 6 | Bộ câu hỏi trắc nghiệm Giải phẫu 4 đáp án kèm giải thích & mẹo ghi nhớ |
| 4 | `/flashcards` | 6 | Thẻ ghi nhớ 2 mặt (mặt trước/mặt sau, thuật ngữ Latin, trạng thái đã thuộc) |
| 5 | `/users` | 6 | Tài khoản đủ 4 vai trò (Sinh viên Y1 K46, Giảng viên, Quản trị viên) |
| 6 | `/notes` | 5 | Ghi chú ôn tập cá nhân gắn theo `userId` và `organId` |
| 7 | `/topicSuggestions` | 5 | Đề xuất học liệu/cơ quan từ Khách & Sinh viên (đủ trạng thái `pending` / `approved` / `rejected`) |
| 8 | `/notifications` | 6 | Thông báo học tập, duyệt đề xuất và cập nhật hệ thống |

**Tổng cộng:** **8 entity**, **50 bản ghi** chuẩn REST (mỗi bản ghi đều có `id` duy nhất).

## 2. Cách chạy JSON Server

### Cách 1: Chạy bằng Node.js (`json-server` chuẩn)
```bash
# Khởi chạy JSON Server cổng 3000
npm run api
# hoặc chạy trực tiếp:
npx json-server --watch db.json --port 3000
```
*(Nếu dùng cú pháp JSON Server v0.17 cổ điển: `npm run api:v0`)*

### Cách 2: Chạy nhanh trên Windows không cần Node.js (PowerShell Mock REST Server)
```powershell
powershell -ExecutionPolicy Bypass -File scripts/mock-api.ps1
```
Máy chủ sẽ mở cùng địa chỉ `http://localhost:3000` với đầy đủ CORS và hỗ trợ `GET`, `POST`, `PATCH`, `DELETE` trên cả 8 entity của `db.json`.

## 3. Danh sách Endpoint kiểm thử nhanh

- `GET http://localhost:3000/systems`
- `GET http://localhost:3000/organs`
- `GET http://localhost:3000/organs/heart`
- `GET http://localhost:3000/quizzes`
- `GET http://localhost:3000/flashcards`
- `GET http://localhost:3000/users`
- `GET http://localhost:3000/notes`
- `GET http://localhost:3000/topicSuggestions`
- `GET http://localhost:3000/notifications`

### Ví dụ ghi dữ liệu (PATCH / POST / DELETE)
```bash
# Đánh dấu đã thuộc cơ quan 'pulmonary-artery'
curl -X PATCH http://localhost:3000/organs/pulmonary-artery -H "Content-Type: application/json" -d "{\"mastered\": true}"

# Thêm ghi chú mới
curl -X POST http://localhost:3000/notes -H "Content-Type: application/json" -d "{\"id\": \"note-6\", \"userId\": \"u-sv-01\", \"organId\": \"capillaries\", \"content\": \"Mao mạch thành 1 lớp nội mô\"}"
```
