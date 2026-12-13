# PHÂN TÍCH CẤU TRÚC BỐ CỤC WEBSITE THEO 3 LỚP SONG SONG

- **Đối tượng phân tích:** Trang **"Học theo hệ cơ quan: Hệ tuần hoàn"** — AnatomAR (`pages/student-system-view.html`, `css/style.css`, `css/responsive.css`)
- **Phương pháp:** Tư duy từ ngoài vào trong, từ trên xuống dưới, phân tích **song song 3 lớp** cho từng thành phần: **(A) Layout Box**, **(B) CSS Layout Technique**, **(C) Content + HTML Semantic**.

---

## BƯỚC 1 — CẤU TRÚC TỔNG THỂ TOÀN TRANG (LAYOUT MAP)

```text
page (body)
├── skip-link                             [Position fixed – hỗ trợ bàn phím a11y]
└── app-shell                             [CSS Grid: 248px | 1fr]
    ├── sidebar                           [Flex column – điều hướng trái cố định]
    │   ├── brand-link
    │   ├── nav-group (Học tập)
    │   ├── nav-group (Tài nguyên)
    │   └── sidebar-foot (user-pill)
    ├── sidebar-backdrop                  [Position fixed – lớp phủ mobile drawer]
    └── main-col                          [Flex column – cột nội dung chính]
        ├── topbar                        [Flex row – thanh trên sticky]
        └── content (main)                [Container căn giữa max-width: 1320px]
            ├── page-head                 [Flex row – tiêu đề & CTA]
            ├── state-toolbar             [Flex row – thanh kiểm thử 3 trạng thái]
            ├── system-chips              [Flex row – dải chip chọn hệ cơ quan]
            └── main-workspace
                ├── study-grid            [CSS Grid 2 cột: 1.12fr | 0.88fr]
                │   ├── stack-col (trái)  [Flex column: SVG Card + Detail Card]
                │   └── stack-col (phải)  [Flex column: Organ List + Notes Card]
                └── quiz-section          [Normal Flow + Grid options – Trắc nghiệm nhanh]
```

| Vùng lớn | Tên class đề xuất | Vai trò | Phạm vi | Quan hệ cha | Cần container căn giữa? |
|---|---|---|---|---|---|
| Khung ứng dụng | `app-shell` | Chia bố cục sidebar trái + cột chính phải | Toàn bộ chiều rộng & `100vh` | Con trực tiếp của `body` | Không (full-bleed) |
| Thanh bên | `sidebar` | Điều hướng giữa các trang và hiển thị tài khoản | Cột trái cố định `248px` (desktop), drawer trượt (mobile) | Con của `app-shell` | Không |
| Thanh trên | `topbar` | Nút menu mobile, breadcrumb vị trí, badge nguồn `db.json` | Phía trên `main-col`, bám dính (`sticky`) | Con của `main-col` | Không |
| Vùng nội dung | `content` | Chứa tiêu đề, bộ lọc, sơ đồ SVG, danh sách và quiz | Thân trang chính | Con của `main-col` | **Có** (`max-width: 1320px; margin: 0 auto`) |
| Lưới học tập | `study-grid` | Chia 2 cột trực quan (SVG + Chi tiết \| Danh sách + Ghi chú) | Phần trọng tâm của `content` | Con của `main-workspace` | Thừa hưởng từ `content` |
| Trắc nghiệm | `quiz-section` | Kiểm tra nhanh kiến thức kèm giải thích giải phẫu | Cuối `main-workspace` | Con của `main-workspace` | Thừa hưởng từ `content` |

---

## BƯỚC 2 — PHÂN TÍCH TỪNG COMPONENT THEO 3 LỚP SONG SONG

---

### 1. APP SHELL (KHUNG ỨNG DỤNG)

#### 1.1. Nhận diện Layout Box
Tên hộp: `app-shell`
```text
body
└── app-shell
    ├── sidebar
    └── main-col
```
- **Vai trò:** Khung xương cao nhất chia trang ứng dụng học tập thành 2 vùng độc lập: thanh điều hướng trái (`sidebar`) và vùng làm việc phải (`main-col`).
- **Vì sao cần hộp riêng:** Để kiểm soát đồng thời độ rộng cố định của sidebar (`248px`) và độ rộng co giãn của phần nội dung (`minmax(0, 1fr)`), tránh tràn ngang khi thu nhỏ màn hình.

#### 1.2. Tư duy dàn trang CSS
- **Layout mode chính:** **CSS Grid** (2 cột có tỷ lệ cố định + co giãn).
```css
.app-shell {
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  min-height: 100vh;
}
```
- **Giải thích:** Dùng `minmax(0, 1fr)` thay vì `1fr` để cột phải không bị các phần tử con (như dải chip cuộn ngang hoặc SVG) đẩy phình vượt quá chiều rộng khung nhìn.

#### 1.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Thanh điều hướng trái | Vùng phụ trợ điều hướng | `aside` |
| Cột nội dung chính | Bao bọc `header` + `main` | `div` |

#### 1.4. Phiên bản chỉ dùng `div`
```html
<div class="app-shell">
  <div class="sidebar">...</div>
  <div class="main-col">...</div>
</div>
```

#### 1.5. Phiên bản HTML Semantic
```html
<div class="app-shell">
  <aside class="sidebar" aria-label="Điều hướng chính AnatomAR">...</aside>
  <div class="main-col">
    <header class="topbar">...</header>
    <main class="content" id="mainContent">...</main>
  </div>
</div>
```

#### 1.6. CSS Layout minh họa
```css
.app-shell {
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  min-height: 100vh;
}
```

#### 1.7. Kết luận tư duy
```text
app-shell
Layout: sidebar (248px) + main-col (1fr)
CSS: CSS Grid 2 cột
HTML: div.app-shell → aside.sidebar + div.main-col (header + main)
```

---

### 2. SIDEBAR (THANH ĐIỀU HƯỚNG TRÁI)

#### 2.1. Nhận diện Layout Box
Tên hộp: `sidebar`
```text
app-shell
└── sidebar
    ├── brand-link
    ├── nav-group (Học tập)
    ├── nav-group (Tài nguyên)
    └── sidebar-foot
        └── user-pill
```
- **Vai trò:** Giữ các liên kết điều hướng và thông tin sinh viên luôn dễ truy cập khi cuộn trang.

#### 2.2. Tư duy dàn trang CSS
- **Layout mode chính:** **Flexbox** (trục dọc `column`) kết hợp `position: sticky` trên desktop và `position: fixed` trên mobile.
```text
Flex Container: .sidebar
Flex Items: .brand-link, .nav-group, .sidebar-foot
```
```css
.sidebar {
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
}
.sidebar-foot {
  margin-top: auto; /* đẩy khối tài khoản xuống đáy sidebar */
}
```
- **Nested Flexbox:** Bên trong `.brand-link`, `.nav-item a`, `.user-pill` dùng `display: flex; align-items: center; gap: 10px` để căn biểu tượng/avatar thẳng hàng ngang với chữ.

#### 2.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Logo + tên ứng dụng | Liên kết về trang chủ | `a`, `svg`, `span` |
| Nhóm menu điều hướng | Điều hướng chính | `nav`, `ul`, `li`, `a` |
| Thông tin sinh viên | Thẻ người dùng | `div`, `strong`, `span` |

#### 2.4. Phiên bản chỉ dùng `div`
```html
<div class="sidebar">
  <div class="brand-link">AnatomAR</div>
  <div class="nav-group">
    <div class="nav-item">Học theo hệ cơ quan</div>
  </div>
  <div class="sidebar-foot">Hoàng Huy (SV3)</div>
</div>
```

#### 2.5. Phiên bản HTML Semantic
```html
<aside class="sidebar" aria-label="Điều hướng chính AnatomAR">
  <a class="brand-link" href="../index.html">
    <span class="brand-mark" aria-hidden="true">...</span>
    <span>AnatomAR <span class="brand-sub">CSE122 · Nhóm 03</span></span>
  </a>
  <nav class="nav-group" aria-label="Học tập sinh viên">
    <div class="nav-label">Học tập</div>
    <ul class="nav-list">
      <li class="nav-item"><a href="student-system-view.html" aria-current="page">Học theo hệ cơ quan</a></li>
    </ul>
  </nav>
  <div class="sidebar-foot">
    <div class="user-pill">...</div>
  </div>
</aside>
```

#### 2.6. CSS Layout minh họa
```css
.sidebar { display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; }
.nav-list { display: flex; flex-direction: column; gap: 4px; }
.sidebar-foot { margin-top: auto; }
```

#### 2.7. Kết luận tư duy
```text
sidebar
Layout: brand + nav-groups + user-pill (đẩy xuống đáy)
CSS: Flexbox column + sticky (desktop) / fixed drawer (mobile)
HTML: aside → a + nav > ul > li > a + div.sidebar-foot
```

---

### 3. TOPBAR (THANH TRÊN CỐ ĐỊNH)

#### 3.1. Nhận diện Layout Box
Tên hộp: `topbar`
```text
main-col
└── topbar
    ├── topbar-left
    │   ├── menu-btn (chỉ hiện ở <= 960px)
    │   └── breadcrumb
    └── topbar-right
        └── data-source-badge
```

#### 3.2. Tư duy dàn trang CSS
- **Layout mode chính:** **Flexbox** (trục ngang `row`) + `position: sticky`.
```text
Flex Container: .topbar
Flex Items: .topbar-left, .topbar-right
```
```css
.topbar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  position: sticky;
  top: 0;
}
```

#### 3.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Nút mở menu mobile | Thao tác mở drawer | `button` (`aria-expanded`, `aria-controls`) |
| Đường dẫn vị trí | Điều hướng breadcrumb | `nav`, `a`, `strong` |
| Nhãn nguồn `db.json` | Trạng thái kết nối dữ liệu | `span` |

#### 3.4. Phiên bản chỉ dùng `div`
```html
<div class="topbar">
  <div class="topbar-left">
    <div class="menu-btn">≡</div>
    <div class="breadcrumb">AnatomAR / Sinh viên / Học theo hệ cơ quan</div>
  </div>
  <div class="topbar-right">
    <div class="badge">Nguồn: db.json</div>
  </div>
</div>
```

#### 3.5. Phiên bản HTML Semantic
```html
<header class="topbar">
  <div class="topbar-left">
    <button type="button" class="menu-btn" aria-label="Mở menu điều hướng" aria-expanded="false">...</button>
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="../index.html">AnatomAR</a> / <strong>Học theo hệ cơ quan</strong>
    </nav>
  </div>
  <div class="topbar-right">
    <span class="badge badge-info">Nguồn: db.json</span>
  </div>
</header>
```

#### 3.6. CSS Layout minh họa
```css
.topbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.topbar-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
```

#### 3.7. Kết luận tư duy
```text
topbar
Layout: left (menu + breadcrumb) ↔ right (badge)
CSS: Flexbox row space-between + sticky
HTML: header → button + nav + span
```

---

### 4. PAGE HEAD & STATE TOOLBAR & SYSTEM CHIPS

#### 4.1. Nhận diện Layout Box
```text
content (main)
├── page-head
│   ├── heading-group (eyebrow + h1 + sub)
│   └── page-actions (CTA Làm trắc nghiệm)
├── state-toolbar
│   ├── label
│   └── state-toolbar-group (4 nút trạng thái)
└── system-chips
    └── chip × 8
```

#### 4.2. Tư duy dàn trang CSS
- **Layout mode chính:** **Flexbox** (`row` + `wrap` cho `page-head` và `state-toolbar`; `row` + `overflow-x: auto` cho `system-chips`).
- **Vì sao không dùng Grid:** Số lượng nút/chip có độ rộng phụ thuộc độ dài văn bản tiếng Việt → Flexbox xử lý co giãn theo nội dung tự nhiên hơn.
```css
.page-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; flex-wrap: wrap; }
.state-toolbar { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.system-chips { display: flex; gap: 8px; overflow-x: auto; }
```

#### 4.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Tên hệ cơ quan | Tiêu đề chính duy nhất của trang | `h1` |
| Mô tả tiến độ | Đoạn tóm tắt | `p`, `strong` |
| Nút chuyển tới Quiz | Liên kết neo nội trang | `a` (`href="#quickQuizSection"`) |
| Nút chuyển trạng thái / chọn hệ | Thao tác đổi trạng thái UI | `button` (`aria-pressed`) |

#### 4.4. Phiên bản chỉ dùng `div`
```html
<div class="page-head">
  <div class="heading-group"><div>Hệ tuần hoàn</div><div>8 cơ quan chính</div></div>
  <div class="page-actions"><div>Làm trắc nghiệm nhanh</div></div>
</div>
```

#### 4.5. Phiên bản HTML Semantic
```html
<div class="page-head">
  <div>
    <div class="eyebrow">Học theo hệ cơ quan · Dành cho sinh viên Y1</div>
    <h1 class="page-title">Hệ tuần hoàn</h1>
    <p class="page-sub">Systema cardiovasculare · <strong>8 cơ quan chính</strong></p>
  </div>
  <div class="page-actions">
    <a class="btn btn-primary" href="#quickQuizSection">Làm trắc nghiệm nhanh</a>
  </div>
</div>
```

#### 4.6. CSS Layout minh họa
```css
.page-head { display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.system-chips { display: flex; gap: 8px; overflow-x: auto; }
.chip { flex-shrink: 0; }
```

#### 4.7. Kết luận tư duy
```text
page-head / state-toolbar / system-chips
Layout: hàng ngang linh hoạt theo độ dài chữ
CSS: Flexbox row + wrap (hoặc overflow-x: auto)
HTML: h1, p, a (điều hướng), button (thao tác trạng thái)
```

---

### 5. STUDY GRID — SƠ ĐỒ SVG TƯƠNG TÁC + TOOLTIP (CỘT TRÁI)

#### 5.1. Nhận diện Layout Box
Tên hộp: `study-grid` → `svg-stage-wrap` + `svg-tooltip`
```text
study-grid                              [CSS Grid 1.12fr : 0.88fr]
├── stack-col (cột trái)                [Flex column]
│   ├── card (Sơ đồ SVG)
│   │   ├── card-head (title + zoom buttons)
│   │   └── card-body
│   │       ├── svg-stage-wrap          [Position: relative]
│   │       │   ├── svg-zoom-inner      [SVG 8 vùng cơ quan]
│   │       │   └── svg-tooltip         [Position: absolute góc trên phải]
│   │       └── svg-legend              [Flex wrap]
│   └── card (Chi tiết học liệu 4 khối) [Normal Flow / CSS Grid 1 cột]
└── stack-col (cột phải)                [Flex column]
```

#### 5.2. Tư duy dàn trang CSS
- **Lưới cha `study-grid`:** **CSS Grid** tỷ lệ `1.12fr : 0.88fr` (ưu tiên không gian rộng hơn cho sơ đồ SVG).
- **Vùng sơ đồ `svg-stage-wrap`:** Kết hợp **Flexbox center** + **Position `relative` / `absolute`**:
  - Mốc định vị (`position: relative`): `.svg-stage-wrap`
  - Phần tử nổi (`position: absolute; top: 12px; right: 12px`): `.svg-tooltip` (trên mobile `≤ 600px` chuyển về `position: static` để không che sơ đồ!).
- **Thẻ chi tiết `detail-grid`:** Không cần Flexbox phức tạp vì 4 khối (*Vị trí, Chức năng, Cấu tạo, Mẹo nhớ*) vốn xếp dọc theo **Normal Flow** (hoặc `display: grid; gap: 10px` để tạo khoảng cách đều).

#### 5.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Tiêu đề thẻ sơ đồ | Tiêu đề mục cấp 2 | `h2` |
| Nút phóng to / thu nhỏ | Thao tác điều khiển zoom | `button` (`aria-label`) |
| Sơ đồ 8 cơ quan | Đồ họa vector tương tác | `svg`, `<g role="button" tabindex="0">` |
| Hộp mô tả vị trí/chức năng | Chú giải nổi | `aside` (`role="tooltip"`) |
| 4 mục chi tiết cơ quan | Nội dung văn bản phân cấp | `section`, `h4`, `p` |

#### 5.4. Phiên bản chỉ dùng `div`
```html
<div class="svg-stage-wrap">
  <div class="svg-zoom-inner">[SVG]</div>
  <div class="svg-tooltip">
    <div class="svg-tooltip-title">1. Tim</div>
    <div>Vị trí: Trung thất giữa...</div>
  </div>
</div>
```

#### 5.5. Phiên bản HTML Semantic
```html
<section class="card" aria-labelledby="svgCardTitle">
  <div class="card-head">
    <h2 id="svgCardTitle">Sơ đồ SVG Hệ tuần hoàn (8 cơ quan)</h2>
    <div>
      <button type="button" aria-label="Thu nhỏ sơ đồ">−</button>
      <button type="button" aria-label="Phóng to sơ đồ">+</button>
    </div>
  </div>
  <div class="card-body">
    <div class="svg-stage-wrap">
      <div class="svg-zoom-inner" id="svgMount"></div>
      <aside class="svg-tooltip" role="tooltip">...</aside>
    </div>
  </div>
</section>
```

#### 5.6. CSS Layout minh họa
```css
.study-grid { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr); gap: 18px; }
.svg-stage-wrap { position: relative; display: flex; align-items: center; justify-content: center; }
.svg-tooltip { position: absolute; top: 12px; right: 12px; max-width: 260px; }
```

#### 5.7. Kết luận tư duy
```text
svg-card
Layout: stage (SVG + tooltip nổi) + legend
CSS: Grid (cha 2 cột) + Position relative/absolute (tooltip) + Flex wrap (legend)
HTML: section → h2 + button + svg + aside[role="tooltip"]
```

---

### 6. DANH SÁCH 8 CƠ QUAN & GHI CHÚ CÁ NHÂN (CỘT PHẢI)

#### 6.1. Nhận diện Layout Box
```text
stack-col (cột phải)
├── card (Danh sách 8 cơ quan)
│   ├── card-head (title + progressbar + badge)
│   └── card-body
│       ├── list-controls               [Flex row + wrap: search + select]
│       └── organ-list                  [Flex column]
│           └── li > organ-btn          [Flex row space-between]
└── card (Ghi chú ôn tập cá nhân)
    ├── card-head
    └── card-body
        ├── state-box (khi rỗng)        [Flex column center]
        └── form-area (textarea + note-actions [Flex row space-between])
```

#### 6.2. Tư duy dàn trang CSS
- **Thanh tìm kiếm & lọc `list-controls`:** Flexbox `row` + `wrap`, ô tìm kiếm `flex: 1 1 180px` tự chiếm hết khoảng trống còn lại.
- **Mỗi hàng cơ quan `organ-btn`:** Flexbox `row` + `justify-content: space-between` đẩy cụm `(số thứ tự + tên Việt/Latin)` sang trái và badge `Đã thuộc/Chưa thuộc` sang phải.
- **Khối `textarea` ghi chú:** Normal Flow (`width: 100%`), không cần Flexbox/Grid; chỉ hàng nút `note-actions` bên dưới dùng Flexbox `space-between`.

#### 6.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Thanh tiến độ thuộc | Chỉ báo tiến độ | `div[role="progressbar"]` (`aria-valuenow`) |
| Ô tìm kiếm & bộ lọc | Nhập liệu & lọc | `label`, `input[type="search"]`, `select` |
| Danh sách 8 cơ quan | Danh sách mục chọn | `ul`, `li`, `button` |
| Ô nhập ghi chú | Nhập văn bản nhiều dòng | `label`, `textarea`, `button` |

#### 6.4. Phiên bản chỉ dùng `div`
```html
<div class="organ-list">
  <div class="organ-btn">
    <div class="organ-btn-left"><div>01</div><div>Tim (Cor)</div></div>
    <div class="badge">Đã thuộc</div>
  </div>
</div>
```

#### 6.5. Phiên bản HTML Semantic
```html
<ul class="organ-list">
  <li>
    <button type="button" class="organ-btn" aria-current="true">
      <span class="organ-btn-left">
        <span class="organ-num">01</span>
        <span><span class="organ-name">Tim</span><span class="organ-latin">Cor</span></span>
      </span>
      <span class="badge badge-ok">Đã thuộc</span>
    </button>
  </li>
</ul>
```

#### 6.6. CSS Layout minh họa
```css
.list-controls { display: flex; gap: 8px; flex-wrap: wrap; }
.search-input { flex: 1 1 180px; }
.organ-btn { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
```

#### 6.7. Kết luận tư duy
```text
organ-list-card & note-card
Layout: controls + vertical list of horizontal rows; textarea + action row
CSS: Flexbox (controls, rows, actions) + Normal Flow (textarea)
HTML: section → input/select + ul > li > button + textarea
```

---

### 7. QUICK QUIZ SECTION (TRẮC NGHIỆM NHANH KÈM GIẢI THÍCH)

#### 7.1. Nhận diện Layout Box
```text
quiz-section
├── card-head (title + nút tô sáng cơ quan + nút làm lại)
└── card-body
    ├── quiz-question-text              [Normal Flow]
    ├── quiz-options                    [CSS Grid 1 cột, gap: 8px]
    │   └── quiz-option × 4             [Flex row: ký tự A/B/C/D + nội dung]
    ├── quiz-feedback (khi đã chọn)     [Normal Flow – role="status"]
    └── quiz-nav                        [Flex row space-between: Trước | Tiến độ | Sau]
```

#### 7.2. Tư duy dàn trang CSS
- **Nội dung câu hỏi & khung giải thích:** Không cần Flexbox/Grid vì xếp dọc tự nhiên theo **Normal Flow**.
- **Nhóm 4 phương án `quiz-options`:** `display: grid; gap: 8px` tạo khoảng cách đều giữa các nút.
- **Từng phương án `quiz-option`:** Flexbox `row` (`align-items: flex-start; gap: 10px`) để ô chữ cái `A/B/C/D` cố định bên trái (`flex-shrink: 0`) còn đoạn đáp án dài tự xuống dòng thẳng hàng.

#### 7.3. Nhận diện nội dung bên trong
| Nội dung | Vai trò | HTML phù hợp |
|---|---|---|
| Câu hỏi trắc nghiệm | Đoạn văn câu hỏi | `p` |
| 4 phương án A/B/C/D | Nút chọn đáp án | `div[role="group"]`, `button` |
| Phản hồi đúng/sai + giải thích | Thông báo trạng thái động | `div[role="status"]`, `strong`, `p` |
| Nút chuyển câu | Điều khiển phiên quiz | `button` |

#### 7.4. Phiên bản chỉ dùng `div`
```html
<div class="quiz-section">
  <div class="quiz-question-text">Câu 1: Vì sao thành thất trái dày hơn thất phải?</div>
  <div class="quiz-options">
    <div class="quiz-option"><div>A</div><div>Đáp án A...</div></div>
  </div>
  <div class="quiz-nav"><div>Câu trước</div><div>Câu tiếp theo</div></div>
</div>
```

#### 7.5. Phiên bản HTML Semantic
```html
<section class="card quiz-section" id="quickQuizSection" aria-labelledby="quizSectionTitle">
  <div class="card-head">
    <h2 id="quizSectionTitle">Trắc nghiệm nhanh kèm giải thích</h2>
  </div>
  <div class="card-body">
    <p class="quiz-question-text">Câu 1: ...</p>
    <div class="quiz-options" role="group" aria-label="Các phương án trả lời">
      <button type="button" class="quiz-option">
        <span class="quiz-letter">A</span><span>...</span>
      </button>
    </div>
    <div class="quiz-feedback is-ok" role="status">...</div>
    <div class="quiz-nav">
      <button type="button">← Câu trước</button>
      <button type="button">Câu tiếp theo →</button>
    </div>
  </div>
</section>
```

#### 7.6. CSS Layout minh họa
```css
.quiz-options { display: grid; gap: 8px; }
.quiz-option { display: flex; align-items: flex-start; gap: 10px; }
.quiz-nav { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
```

#### 7.7. Kết luận tư duy
```text
quiz-section
Layout: question + 4 options + feedback + prev/next bar
CSS: Normal Flow + Grid (gap) + Flexbox (option row & nav bar)
HTML: section → h2 + p + button (options/nav) + div[role="status"]
```

---

## BƯỚC 3 — BẢN ĐỒ FLEXBOX TRÊN TOÀN TRANG

```text
PAGE
├── app-shell                       [GRID — không dùng Flex]
│   ├── sidebar                     [FLEX COLUMN]
│   │   ├── brand-link              [NESTED FLEX ROW]
│   │   ├── nav-list                [FLEX COLUMN]
│   │   │   └── nav-item a          [NESTED FLEX ROW]
│   │   └── user-pill               [NESTED FLEX ROW]
│   └── main-col                    [FLEX COLUMN]
│       ├── topbar                  [FLEX ROW space-between]
│       │   └── topbar-left         [NESTED FLEX ROW]
│       └── content                 [NORMAL FLOW — không cần Flex]
│           ├── page-head           [FLEX ROW + WRAP]
│           ├── state-toolbar       [FLEX ROW + WRAP]
│           ├── system-chips        [FLEX ROW overflow-x: auto]
│           ├── study-grid          [GRID — không dùng Flex]
│           │   ├── stack-col       [FLEX COLUMN]
│           │   ├── card-head       [FLEX ROW + WRAP]
│           │   ├── svg-stage-wrap  [FLEX CENTER + POSITION RELATIVE]
│           │   ├── svg-legend      [FLEX ROW + WRAP]
│           │   ├── list-controls   [FLEX ROW + WRAP, input flex: 1 1 180px]
│           │   ├── organ-btn       [FLEX ROW space-between]
│           │   ├── state-box       [FLEX COLUMN center]
│           │   └── note-actions    [FLEX ROW space-between]
│           └── quiz-section        [NORMAL FLOW]
│               ├── quiz-option     [FLEX ROW]
│               └── quiz-nav        [FLEX ROW + WRAP space-between]
```

**Nơi KHÔNG cần Flexbox:** `.content` (xếp dọc tự nhiên), `.detail-block` (tiêu đề + đoạn văn xếp dọc), `.note-textarea` (khối 100% chiều rộng), `.quiz-question-text` và `.quiz-feedback`.

---

## BƯỚC 4 — NHẬN DIỆN CSS GRID

| Vùng | Cấu trúc | Vì sao CSS Grid phù hợp hơn Flexbox? | CSS minh họa |
|---|---|---|---|
| `app-shell` | 2 cột: `248px` \| `1fr` | Cột sidebar cố định tuyệt đối, cột chính tự co giãn không tràn ngang nhờ `minmax(0, 1fr)` | `grid-template-columns: 248px minmax(0, 1fr);` |
| `study-grid` | 2 cột: `1.12fr` \| `0.88fr` | Tỷ lệ 2 cột cân đối trực tiếp từ cha, dễ gộp về `1fr` trên tablet/mobile chỉ bằng 1 dòng media query | `grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);` |
| `portal-grid` (`index.html`) | Lưới thẻ tự động `N × 3` | Tự tính số cột theo độ rộng màn hình mà không cần viết nhiều media query | `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));` |

---

## BƯỚC 5 — HÀNH VI RESPONSIVE (DESKTOP → TABLET → MOBILE 360px)

### Desktop (`> 960px`)
```text
[Sidebar 248px] | [Topbar]
                | [SVG + Tooltip nổi (1.12fr)] | [Danh sách 8 cơ quan (0.88fr)]
                | [Chi tiết cơ quan]           | [Ghi chú cá nhân]
                | [Trắc nghiệm nhanh toàn chiều rộng]
```

### Tablet (`≤ 960px`)
```text
[≡ Menu] [Topbar]  (Sidebar ẩn thành drawer trượt từ trái)
[SVG + Tooltip nổi]
[Chi tiết cơ quan]
[Danh sách 8 cơ quan]
[Ghi chú cá nhân]
[Trắc nghiệm nhanh]
```

### Mobile nhỏ (`≤ 600px` xuống tới `360px`)
```text
[≡] Học theo hệ   [db.json]
[Hệ tuần hoàn]
[Dữ liệu thật | Tải | Rỗng | Lỗi]
[Hệ tuần hoàn(8)] [Hô hấp] ... → (cuộn ngang)
[Sơ đồ SVG full-width]
[Tooltip chuyển position: static nằm gọn ngay dưới SVG]
[Chi tiết cơ quan]
[Danh sách 8 cơ quan (vùng chạm >= 44px)]
[Ghi chú cá nhân]
[Trắc nghiệm nhanh]
```

---

## BƯỚC 6 — CÂY DOM GIẢ LẬP TOÀN TRANG

### 6.1. DOM chỉ dùng `div` (học tư duy khoanh hộp)
```text
div.app-shell
├── div.sidebar
│   ├── div.brand-link
│   ├── div.nav-group
│   └── div.sidebar-foot
└── div.main-col
    ├── div.topbar
    └── div.content
        ├── div.page-head
        ├── div.state-toolbar
        ├── div.system-chips
        ├── div.study-grid
        │   ├── div.stack-col (svg-card + detail-card)
        │   └── div.stack-col (organ-list-card + note-card)
        └── div.quiz-section
```

### 6.2. DOM HTML Semantic chuẩn
```text
body
├── a.skip-link
└── div.app-shell
    ├── aside.sidebar
    │   ├── a.brand-link
    │   ├── nav.nav-group > ul > li > a
    │   └── div.sidebar-foot
    └── div.main-col
        ├── header.topbar
        │   ├── button.menu-btn
        │   ├── nav.breadcrumb
        │   └── span.badge
        └── main.content
            ├── div.page-head (h1, p, a)
            ├── div.state-toolbar[role="region"] (button × 4)
            ├── div.system-chips[role="group"] (button × 8)
            ├── div.study-grid
            │   ├── section (SVG + aside[role="tooltip"])
            │   ├── section (Chi tiết cơ quan)
            │   ├── section (input + select + ul > li > button)
            │   └── section (textarea + button)
            └── section.quiz-section (h2, p, button × 4, div[role="status"])
```

---

## BƯỚC 7 — BẢNG TỔNG HỢP TOÀN TRANG

| Component | Layout Box | Layout Technique | Flex Container? | Flex Items | Nội dung chính | HTML Semantic |
|---|---|---|---|---|---|---|
| Khung trang | `app-shell` | CSS Grid | Không | — | Sidebar + cột chính | `div`, `aside`, `main` |
| Thanh bên | `sidebar` | Flexbox (`column`) | Có | `brand-link`, `nav-group`, `sidebar-foot` | Logo, menu, tài khoản | `aside`, `nav`, `ul`, `li`, `a` |
| Thanh trên | `topbar` | Flexbox (`row`) | Có | `topbar-left`, `topbar-right` | Menu, breadcrumb, badge | `header`, `button`, `nav`, `span` |
| Đầu trang | `page-head` | Flexbox (`row` + `wrap`) | Có | `heading-group`, `page-actions` | Tiêu đề hệ, CTA Quiz | `h1`, `p`, `a` |
| Thanh trạng thái | `state-toolbar` | Flexbox (`row` + `wrap`) | Có | `label`, `state-toolbar-group` | 4 nút đổi trạng thái | `div[role="region"]`, `button` |
| Dải chip hệ | `system-chips` | Flexbox (`row` scroll) | Có | `chip` × 8 | 8 hệ cơ quan | `div[role="group"]`, `button` |
| Lưới học tập | `study-grid` | CSS Grid 2 cột | Không | — | Cột trái & cột phải | `div` chứa các `section` |
| Sơ đồ SVG | `svg-stage-wrap` | Flex + Position `rel/abs` | Có | `svg-zoom-inner`, `svg-tooltip` | Sơ đồ 8 cơ quan + tooltip | `section`, `svg`, `aside[role="tooltip"]` |
| Danh sách cơ quan | `organ-btn` | Flexbox (`row`) | Có | `organ-btn-left`, `badge` | Tên Việt/Latin + trạng thái | `ul`, `li`, `button` |
| Trắc nghiệm | `quiz-section` | Normal Flow + Grid + Flex | Ở hàng con | `quiz-letter`, `span` / nút điều hướng | Câu hỏi, 4 đáp án, giải thích | `section`, `h2`, `p`, `button`, `div[role="status"]` |

---

## BƯỚC 8 — CÂY QUYẾT ĐỊNH DÀNH CHO SINH VIÊN

```text
Nhìn thấy một vùng giao diện
        ↓
Khoanh hộp & đặt tên theo vai trò (không đặt box1, left-blue)
        ↓
Xác định quan hệ cha – con
        ↓
Các con cần xếp 1 chiều (ngang hoặc đẩy 1 phần tử xuống đáy)?
├── Có → Flexbox (chỉ rõ Container, Items, direction, gap, wrap)
└── Không
        ↓
Có cấu trúc lưới cột/hàng tỷ lệ rõ ràng?
├── Có → CSS Grid (grid-template-columns, gap)
└── Không
        ↓
Có phần tử nổi đè lên vùng cha (tooltip, badge, drawer)?
├── Có → Position (relative ở cha, absolute/fixed ở con)
└── Không → Normal Flow (không cần thêm Flex/Grid thừa)
        ↓
Phân loại nội dung (tiêu đề / link / nút thao tác / danh sách / form)
        ↓
Chọn thẻ HTML Semantic chuẩn (h1–h4, nav, section, aside, button, a, ul/li...)
```

---

## BƯỚC 9 — CÁC LỖI TƯ DUY PHỔ BIẾN CẦN TRÁNH

1. **Lạm dụng Flexbox ở mọi nơi:** Bọc cả đoạn văn xếp dọc trong `display: flex; flex-direction: column` khi Normal Flow vốn đã làm sẵn.
2. **Nhầm lẫn giữa `<a>` và `<button>`:** Chuyển trang hoặc nhảy neo (`#quickQuizSection`) phải dùng `<a>`; hành động đổi trạng thái UI (chọn cơ quan, phóng to SVG, chọn đáp án quiz, mở menu) phải dùng `<button type="button">`.
3. **Quên `minmax(0, 1fr)` trong CSS Grid:** Khiến màn hình 360px bị tràn ngang do phần tử con không co lại được.
4. **Để Tooltip `position: absolute` trên màn hình nhỏ 360px:** Tooltip sẽ đè kín sơ đồ SVG — cần đổi về `position: static` trong media query mobile.
5. **Đặt tên class theo màu sắc/vị trí cứng (`green-box`, `left-div`):** Khi đổi giao diện hoặc xếp dọc trên mobile, tên class trở nên sai nghĩa. Luôn đặt theo vai trò (`study-grid`, `organ-list`, `svg-tooltip`).
