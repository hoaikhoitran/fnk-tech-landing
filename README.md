# Bảo tàng Lịch sử Tự nhiên — Landing Page

Trang landing premium theo phong cách bảo tàng lịch sử tự nhiên (chủ đề khủng long /
cổ sinh vật), giao diện đơn sắc, hiệu ứng chuyển động mượt và bố cục responsive.

## Công nghệ

- **React 19** + **Vite 6** + **TypeScript** (strict)
- **Tailwind CSS 4** (cấu hình qua `@theme` trong `src/index.css`)
- **Motion** (Framer Motion) cho animation reveal & micro-interactions
- **Lucide React** cho icon
- Font: **Inter** + **JetBrains Mono** (nạp qua Google Fonts trong `index.html`)

## Cài đặt & chạy

```bash
# 1. Cài dependencies
npm install

# 2. Chạy môi trường phát triển (mặc định http://localhost:5173)
npm run dev

# 3. Build production
npm run build

# 4. Xem thử bản build
npm run preview

# (tuỳ chọn) Kiểm tra kiểu TypeScript
npm run typecheck
```

## Cấu trúc thư mục

```
src/
├─ components/
│  ├─ brand/            # Emblem bảo tàng (mark nhỏ + emblem lớn vẽ động)
│  ├─ layout/           # Navbar, Footer
│  ├─ sections/         # Hero, Explore, Collection, Chapters, ContactSection
│  ├─ ui/               # Container, Button, SectionHeading (tái sử dụng)
│  ├─ ContactBubble.tsx # Bong bóng liên hệ nổi cố định
│  └─ SandTransitionImage.tsx  # Hiệu ứng "tan cát" chuyển ảnh (SVG filter)
├─ data/
│  └─ site.ts           # ⭐ Toàn bộ nội dung, ảnh/video & thông tin liên hệ
├─ hooks/
│  └─ useAutoCycle.ts   # Tự động xoay vòng chương trưng bày
├─ lib/
│  ├─ motion.ts         # Variants animation dùng chung
│  └─ utils.ts          # Helper `cn()` ghép class
├─ App.tsx              # Lắp ráp các section
├─ main.tsx             # Điểm khởi tạo React
└─ index.css            # Tailwind + design tokens
```

## Chỉnh sửa nội dung

Tất cả nội dung được tập trung trong **[`src/data/site.ts`](src/data/site.ts)** — không
cần đụng tới code giao diện.

### 1. Thông tin liên hệ

Sửa object `contact`. Các giá trị `your-email@example.com`, `your-username`,
`0000000000` là **placeholder** — hãy thay bằng thông tin thật:

```ts
export const contact: ContactConfig = {
  github: "https://github.com/hoaikhoitran",
  email: "your-email@example.com",   // 👉 email thật
  messenger: "https://m.me/your-username", // 👉 Messenger/Facebook thật
  zalo: "https://zalo.me/0000000000",      // 👉 số Zalo thật
  phone: "+84 000 000 000",                // 👉 số điện thoại thật
};
```

Thông tin này được dùng đồng thời cho **bong bóng liên hệ nổi** (góc dưới phải) và
**khu vực liên hệ gần footer**.

### 2. Chương trưng bày & ảnh

Sửa mảng `chapters.items` (tên chương + ảnh) và object `assets` (video nền + ảnh
Cloudinary). Tên trường ảnh tự mô tả, dễ thay.

### 3. Văn bản các section

Mỗi section có object riêng: `site`, `hero`, `explore`, `collection`, `chapters`,
`contactSection`, `footer`. Sửa trực tiếp chuỗi tiếng Việt trong đó.

## Ghi chú kỹ thuật

- **Hiệu ứng tan cát** (`SandTransitionImage`) dùng SVG `feTurbulence` +
  `feDisplacementMap`, biên độ dịch chuyển được tween bằng `requestAnimationFrame`.
- **Auto-cycle** chương trưng bày tạm dừng khi rê chuột vào khu vực danh sách.
- Toàn bộ animation **tôn trọng `prefers-reduced-motion`** của người dùng.
- Video nền hero **fade-in có chủ đích** sau khi tải để first paint gọn gàng.
```
"# fnk-tech-landing" 
