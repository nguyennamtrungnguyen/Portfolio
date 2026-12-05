# Nguyễn Nam Trung Nguyên — Personal Portfolio

Portfolio cá nhân được thiết kế theo phong cách **hiện đại, sạch, chuyên nghiệp** với tông màu xanh dương chủ đạo, phục vụ đồng thời hai mục tiêu:
1. Giới thiệu năng lực kỹ thuật với nhà tuyển dụng **Software Engineering Intern (Backend / Full-stack / Mobile)**.
2. Giới thiệu dịch vụ thực tế và kết nối nhanh chóng với khách hàng **Freelance**.

- **Live Demo:** [https://nguyennamtrungnguyen.vercel.app](https://nguyennamtrungnguyen.vercel.app)

---

## Preview

> Đặt ảnh chụp giao diện thực tế vào `public/preview.png` và bỏ chú thích dòng dưới để hiển thị:

<!-- ![Portfolio Preview](./public/preview.png) -->

---

## Tech Stack

- **Core:** React 19, TypeScript, Vite 8
- **Styling & UI:** Tailwind CSS v4, CSS Custom Properties (Light / Dark mode), Lucide Icons
- **Animation:** Framer Motion (tôn trọng `prefers-reduced-motion`)
- **Form & Validation:** React Hook Form + Custom Schema Resolver (`schema.ts`), chống spam (Honeypot + Cooldown)
- **i18n:** Hỗ trợ song ngữ Tiếng Việt (mặc định) và Tiếng Anh
- **Deployment:** Vercel

---

## Cấu trúc thư mục (Feature-based Architecture)

```text
src/
├── app/                  # App shell, ThemeProvider, LanguageProvider, theme.css
├── features/             # Mỗi feature độc lập, chỉ export qua index.ts, không import chéo
│   ├── hero/
│   ├── about/
│   ├── skills/
│   ├── projects/
│   ├── services/
│   ├── process/
│   └── contact/          # components/, hooks/, api.ts, schema.ts, index.ts
├── shared/               # Button, Badge, Section, Reveal, Navbar, Footer, icons, hooks, utils
├── data/                 # Toàn bộ nội dung tập trung: profile.ts, skills.ts, projects.ts, services.ts
└── main.tsx
```

---

## Cài đặt & Chạy trên máy cá nhân

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy môi trường development
npm run dev

# 3. Kiểm tra kiểu TypeScript & build bản production
npm run build

# 4. Xem trước bản build
npm run preview
```

---

## Cấu hình biến môi trường cho Form liên hệ

Sao chép file `.env.example` thành `.env` ở thư mục gốc của dự án:

```bash
cp .env.example .env
```

Hỗ trợ 2 dịch vụ gửi form không cần backend riêng (chỉ cần điền **1 trong 2**):

```env
# Lựa chọn 1 (Khuyên dùng): Web3Forms - Tạo Access Key miễn phí tại https://web3forms.com
VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here

# Lựa chọn 2: Formspree - Tạo form tại https://formspree.io
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

- **Khi triển khai trên Vercel:** Vào *Project Settings → Environment Variables*, thêm `VITE_WEB3FORMS_ACCESS_KEY` (hoặc `VITE_FORMSPREE_ENDPOINT`), sau đó redeploy.
- **Chế độ dự phòng tự động (`mailto:`):** Nếu chưa cấu hình biến môi trường nào, form vẫn hoạt động bình thường bằng cách tự động mở ứng dụng Email của người gửi tới `nguyennamtrungnguyen@gmail.com` với tiêu đề và nội dung đã điền sẵn.

---

## Tuỳ chỉnh nhanh nội dung

- **Bật/tắt trạng thái nhận Freelance hoặc thông tin cá nhân:** `src/data/profile.ts` (`availableForFreelance: true | false`)
- **Cập nhật CV:** Đặt bản `.docx` và `.pdf` vào thư mục `public/` và cập nhật đường dẫn `cvUrl`, `cvDocxUrl` trong `src/data/profile.ts` (hỗ trợ xem trực tiếp trên web và tải về cả PDF lẫn DOCX)
- **Thêm ảnh hoặc link demo dự án:** Mở `src/data/projects.ts` và điền `imageUrl` / `demoUrl` (các trường để trống sẽ tự động được ẩn gọn trên giao diện)
- **Chỉnh sửa gói dịch vụ & quy trình làm việc:** `src/data/services.ts`
