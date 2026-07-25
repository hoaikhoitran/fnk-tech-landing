# Landing Page — Hoai Khoi Tran

Trang landing page cá nhân một màn hình (single-viewport), clone 1:1 theo một
thiết kế reference: splash screen mở đầu, logo + menu nổi, hero full viewport
với chữ nền cỡ lớn, hai lớp ảnh hero có hiệu ứng "spotlight" theo con trỏ,
headline xuất hiện theo từng từ và nút CTA dạng pill liên hệ qua email.

## Công nghệ

- **React 19** + **Vite 6** + **TypeScript** (strict)
- **Tailwind CSS 4** cho reset/tokens cơ bản (`src/index.css`)
- CSS thuần cho toàn bộ animation/hiệu ứng đặc thù của reference
  (`src/styles/landing.css`) — timing, easing và giá trị pixel được giữ
  chính xác theo reference thay vì quy đổi qua Tailwind utility
- Font: **Inter** (nạp qua Google Fonts trong `index.html`)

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

# 5. Kiểm tra kiểu TypeScript
npm run typecheck
```

> Dự án hiện chưa cấu hình `lint` hoặc `test` script trong `package.json`.

## Cấu trúc thư mục

```
src/
├─ components/
│  ├─ LandingPage.tsx     # Lắp ráp toàn bộ trang, giữ state menu mở/đóng
│  ├─ SplashScreen.tsx    # Màn hình mở đầu (2 hàng x 5 khối)
│  ├─ SiteLogo.tsx        # Logo monogram "HK" cố định góc trái
│  ├─ MenuButton.tsx      # Nút hamburger tròn cố định góc phải
│  ├─ MenuPanel.tsx       # Panel menu nổi + thông tin liên hệ + CTA
│  ├─ Hero.tsx            # Section hero (duy nhất trên trang)
│  ├─ AnimatedHeadline.tsx# Headline xuất hiện theo từng từ
│  ├─ PillCTA.tsx         # Nút CTA dạng pill (dùng lại cho hero & menu)
│  └─ SpotlightImage.tsx  # Hai lớp ảnh hero + hiệu ứng spotlight (CSS mask)
├─ data/
│  └─ contact.ts          # ⭐ Thông tin liên hệ & nav menu — sửa tại đây
├─ styles/
│  └─ landing.css         # Toàn bộ CSS clone từ reference (splash, menu,
│                           hero, CTA, animation, reduced-motion)
├─ lib/
│  └─ utils.ts            # Helper `cn()` ghép class
├─ App.tsx                # Chỉ render <LandingPage />
├─ main.tsx                # Điểm khởi tạo React
└─ index.css               # Tailwind reset + design tokens + import landing.css
```

## Chỉnh sửa nội dung

### Thông tin liên hệ & nav menu

Sửa `src/data/contact.ts`:

```ts
export const contactInfo = {
  email: "khoiblack1110@gmail.com",
  github: "https://github.com/hoaikhoitran",
  phoneDisplay: "+84 385618524",
  phoneHref: "tel:+84385618524",
  location: "Ho Chi Minh, Vietnam",
};
```

### Headline / chữ nền cỡ lớn / CTA

Sửa trực tiếp trong `src/components/Hero.tsx` (`HEADLINE`, chữ "Websites",
text của `PillCTA`).

### Ảnh hero (2 lớp)

`public/assets/hero/hero-base.svg` (lớp nền) và
`public/assets/hero/hero-reveal.svg` (lớp lộ ra khi rê chuột) — cùng bố cục,
khác cách xử lý màu, tự thiết kế để tránh hotlink ảnh từ reference. Có thể
thay bằng ảnh JPG/WEBP khác miễn giữ đúng layout hai lớp và
`background-size: cover`.

### Logo & favicon

`public/assets/brand/hk-logo.svg` (logo trên hero, dùng `mix-blend-mode:
difference`) và `public/favicon.svg`.

## Ghi chú kỹ thuật

- **Spotlight reveal**: dùng CSS `mask-image: radial-gradient(...)` với
  custom properties `--x`/`--y` được cập nhật qua `requestAnimationFrame`,
  không dùng `canvas.toDataURL()` mỗi frame như bản HTML gốc (tốn hiệu năng).
  Trên thiết bị cảm ứng (không có hover chính xác), giữ trạng thái reveal
  tĩnh hợp lý thay vì giả lập di chuyển chuột.
- **Splash screen** thuần CSS keyframes, không chặn click kể cả khi đang
  chạy animation, không hiển thị lại trong cùng một lần load.
- **Menu nổi**: dùng thuộc tính `inert` khi đóng để loại các link ẩn khỏi
  thứ tự Tab, đóng bằng phím `Escape` (trả focus về nút hamburger), đóng khi
  click vào một link.
- Toàn bộ animation decorative tôn trọng `prefers-reduced-motion`.
