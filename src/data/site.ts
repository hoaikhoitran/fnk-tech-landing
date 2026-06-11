/**
 * ──────────────────────────────────────────────────────────────────────────
 *  NỘI DUNG & CẤU HÌNH TRANG
 * ──────────────────────────────────────────────────────────────────────────
 *  Toàn bộ văn bản hiển thị, tài sản (video/ảnh) và thông tin liên hệ được
 *  tập trung tại đây để dễ chỉnh sửa mà không cần đụng vào code giao diện.
 *
 *  → Cập nhật liên hệ: sửa object `contact` bên dưới.
 *  → Đổi nội dung: sửa các object `site`, `hero`, `explore`, ...
 *  → Đổi ảnh/video: sửa object `assets`.
 */

/* ----------------------------- Tài sản media ----------------------------- */
export const assets = {
  heroVideo:
    "https://res.cloudinary.com/dsdxaxkiz/video/upload/v1779624998/magnific_use-img-2-as-the-exact-ba_Piu3X0W42C_wnrc8f.mp4",
  images: {
    specimen:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624247/01_udnber.png",
    chapterDinosaurs:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624374/02_pmvxxl.png",
    chapterFossils:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624236/03_hcp3jc.png",
    chapterReptiles:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624256/04_get63z.png",
    chapterMarine:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624251/05_kz1tyu.png",
    pterodactyl:
      "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779625001/ChatGPT_Image_May_23_2026_12_24_44_PM_1_lv1dne.png",
  },
} as const;

/* ----------------------------- Thông tin liên hệ ------------------------- */
/**
 * 👉 CHỈNH SỬA TẠI ĐÂY. Các giá trị placeholder cần thay bằng thông tin thật.
 */
export interface ContactConfig {
  github: string;
  email: string;
  /** Số điện thoại chỉ gồm chữ số — dùng cho liên kết tel: */
  phone: string;
  /** Số điện thoại đã định dạng để hiển thị */
  phoneDisplay: string;
  /** Link Zalo */
  zalo: string;
  /** Link Instagram */
  instagram: string;
}

export const contact: ContactConfig = {
  github: "https://github.com/hoaikhoitran",
  email: "khoiblack1110@gmail.com",
  phone: "0385618524",
  phoneDisplay: "0385 618 524",
  zalo: "https://zalo.me/0385618524",
  instagram: "https://www.instagram.com/fnk.tech/",
};

/* ----------------------------- Thương hiệu FNK Tech ---------------------- */
/**
 * Đây vừa là landing page lấy cảm hứng bảo tàng, vừa là trang giới thiệu
 * của nhóm freelance phát triển phần mềm FNK Tech.
 */
export const brand = {
  name: "FNK Tech",
  tagline: "Nhóm freelance phát triển phần mềm",
  instagram: "https://www.instagram.com/fnk.tech/",
  handle: "@fnk.tech",
} as const;

/* ----------------------------- Thương hiệu ------------------------------- */
export const site = {
  name: "Bảo tàng Lịch sử Tự nhiên",
  /** Nhãn ba dòng hiển thị ở đầu trang */
  brandWords: ["Bảo tàng", "Lịch sử", "Tự nhiên"] as const,
  tagline:
    "Khám phá câu chuyện sự sống trên Trái Đất qua khoa học, phát hiện và những điều kỳ thú.",
};

/* ----------------------------- Điều hướng -------------------------------- */
export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Tham quan", href: "#tham-quan" },
  { label: "Triển lãm", href: "#trien-lam" },
  { label: "Khám phá", href: "#kham-pha" },
  { label: "Học hỏi", href: "#hoc-hoi" },
  { label: "Về chúng tôi", href: "#ve-chung-toi" },
  { label: "Dự án", href: "#du-an" },
  { label: "Liên hệ", href: "#gioi-thieu" },
];

/* ----------------------------- Hero -------------------------------------- */
export const hero = {
  eyebrow: "Kỳ quan vượt thời gian",
  headline: "KỲ QUAN VƯỢT THỜI GIAN",
  description:
    "Bước vào thế giới tự nhiên và khám phá những câu chuyện được lưu giữ qua hàng triệu năm.",
  cta: "Khám phá ngay",
  scroll: "Cuộn để khám phá",
  specimen: {
    name: "Tyrannosaurus Rex",
    period: "Kỷ Phấn Trắng muộn",
    age: "68–66 triệu năm trước",
    image: assets.images.specimen,
    stats: [
      { label: "Chiều dài", value: "12,3 m" },
      { label: "Chiều cao", value: "3,7 m" },
    ],
    cta: "Xem chi tiết",
  },
} as const;

/* ----------------------------- Khám phá ---------------------------------- */
export const explore = {
  eyebrow: "Bộ sưu tập sống động",
  title: "Khám phá thế giới tự nhiên",
  description:
    "Khai mở những câu chuyện về quá khứ của hành tinh qua hóa thạch, khoáng vật và các kỳ quan cổ đại.",
  pills: ["Khủng long", "Sự sống cổ đại", "Khoáng vật", "Hóa thạch"] as const,
  cta: "Tìm hiểu thêm",
} as const;

/* ----------------------------- Bộ sưu tập cổ đại ------------------------- */
export const collection = {
  eyebrow: "Bộ sưu tập cổ đại",
  title: "Bộ sưu tập cổ đại",
  description: "Được tuyển chọn từ hàng triệu năm của kỳ quan và khám phá.",
  tags: ["Giáo dục", "Chân thực", "Truyền cảm hứng"] as const,
  statement: "Khám phá quá khứ. Thấu hiểu hiện tại.",
  image: assets.images.pterodactyl,
} as const;

/* ----------------------------- Các chương -------------------------------- */
export interface Chapter {
  id: string;
  name: string;
  image: string;
}

export const chapters = {
  eyebrow: "Chương",
  title: "Đào sâu vào quá khứ của hành tinh",
  description:
    "Mỗi chương là một hành trình xuyên thời gian — từ kỷ nguyên khủng long đến những hóa thạch còn lưu dấu sự sống đầu tiên.",
  items: [
    { id: "01", name: "Thời đại khủng long", image: assets.images.chapterDinosaurs },
    { id: "02", name: "Hóa thạch sự sống cổ đại", image: assets.images.chapterFossils },
    { id: "03", name: "Bò sát kỷ Trung Sinh", image: assets.images.chapterReptiles },
    { id: "04", name: "Phòng trưng bày hóa thạch biển", image: assets.images.chapterMarine },
    { id: "05", name: "Những gã khổng lồ tiền sử", image: assets.images.specimen },
  ] satisfies Chapter[],
} as const;

/* ----------------------------- Liên hệ (footer) -------------------------- */
export const contactSection = {
  eyebrow: "Kết nối · FNK Tech",
  title: "Bắt đầu dự án cùng FNK Tech",
  description:
    "Tư vấn miễn phí, phản hồi nhanh. Hãy nhắn cho chúng tôi về ý tưởng của bạn — từ landing page đến web app theo yêu cầu, chúng tôi đồng hành từ đầu đến khi sản phẩm vận hành.",
} as const;

/* ----------------------------- Footer ------------------------------------ */
export const footer = {
  description:
    "Nơi lưu giữ và lan tỏa câu chuyện về sự sống — kết nối khoa học, khám phá và những điều kỳ thú cho mọi thế hệ.",
  columns: [
    {
      title: "Tham quan",
      links: [
        { label: "Giờ mở cửa & vé", href: "#tham-quan" },
        { label: "Bản đồ & lối vào", href: "#tham-quan" },
        { label: "Tham quan theo nhóm", href: "#gioi-thieu" },
      ],
    },
    {
      title: "Trưng bày",
      links: [
        { label: "Triển lãm thường trực", href: "#trien-lam" },
        { label: "Bộ sưu tập cổ đại", href: "#hoc-hoi" },
        { label: "Khám phá", href: "#kham-pha" },
      ],
    },
  ],
} as const;

/* ----------------------------- Hồ sơ GitHub ------------------------------ */
export const githubProfile = {
  name: "Trần Hoài Khôi",
  username: "hoaikhoitran",
  url: "https://github.com/hoaikhoitran",
} as const;

/* ----------------------------- Giới thiệu (About) ------------------------ */
export const aboutContent = {
  eyebrow: "FNK Tech · Nhóm phát triển phần mềm",
  title: "Đồng hành từ ý tưởng đến triển khai",
  lead: "FNK Tech là nhóm freelance phát triển phần mềm — hỗ trợ nhiệt tình, phản hồi nhanh và đồng hành cùng bạn từ ý tưởng đến khi sản phẩm vận hành.",
  paragraphs: [
    "Chúng tôi nhận các dự án nhỏ, vừa và lớn: từ landing page chi phí hợp lý, website giới thiệu doanh nghiệp, website đặt lịch đến hệ thống quản lý nội bộ và web app theo yêu cầu — phù hợp với sinh viên, startup, hộ kinh doanh và doanh nghiệp.",
    "Về frontend, chúng tôi làm việc với React, TypeScript, Tailwind CSS, Vite, Next.js cùng các thư viện animation như Framer Motion / Motion, chú trọng UI/UX, hiệu năng và kiến trúc component sạch, dễ bảo trì.",
    "Về backend, chúng tôi xây dựng RESTful API và hệ thống với ASP.NET Core (.NET), Entity Framework Core, cơ sở dữ liệu quan hệ cùng cơ chế xác thực và phân quyền người dùng.",
    "Chúng tôi định hướng backend theo Clean Architecture — tách rõ các tầng Domain, Application, Infrastructure và Presentation, dùng DTO, validation và service / use-case layer để hệ thống dễ bảo trì, dễ kiểm thử và dễ mở rộng.",
    "Chúng tôi cũng làm việc với ASP.NET MVC và Razor Pages cho ứng dụng web server-rendered, và quan tâm đến kiến trúc tổng thể: frontend component-based, backend Clean Architecture, API contract rõ ràng và dữ liệu nhất quán.",
  ],
} as const;

/* ----------------------------- Dịch vụ ----------------------------------- */
export type ServiceIcon =
  | "landing"
  | "businessSite"
  | "booking"
  | "internal"
  | "webapp"
  | "backend";

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: "landing",
    title: "Landing page",
    description: "Trang giới thiệu / bán hàng một trang, tối ưu tốc độ và chuyển đổi — chi phí hợp lý.",
  },
  {
    icon: "businessSite",
    title: "Website doanh nghiệp",
    description: "Website nhiều trang giới thiệu công ty, sản phẩm và dịch vụ, chuẩn SEO cơ bản.",
  },
  {
    icon: "booking",
    title: "Website đặt lịch",
    description: "Hệ thống đặt lịch hẹn, quản lý lịch và nhắc lịch cho khách hàng.",
  },
  {
    icon: "internal",
    title: "Hệ thống quản lý nội bộ",
    description: "Phần mềm quản lý dữ liệu, nghiệp vụ và vận hành cho đội ngũ của bạn.",
  },
  {
    icon: "webapp",
    title: "Web app theo yêu cầu",
    description: "Ứng dụng web tuỳ chỉnh đúng theo quy trình và bài toán thực tế.",
  },
  {
    icon: "backend",
    title: "API & backend .NET",
    description: "Thiết kế RESTful API, backend ASP.NET Core và cơ sở dữ liệu quan hệ.",
  },
];

/* ----------------------------- Công nghệ --------------------------------- */
export type TechGroupIcon =
  | "frontend"
  | "backend"
  | "backendArch"
  | "ui"
  | "architecture"
  | "tools";

export interface TechGroup {
  icon: TechGroupIcon;
  label: string;
  items: readonly string[];
}

export const technologies: TechGroup[] = [
  {
    icon: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    icon: "backend",
    label: "Backend",
    items: [
      ".NET",
      "ASP.NET Core",
      "ASP.NET MVC",
      "Razor Pages",
      "Entity Framework Core",
      "RESTful API",
      "Swagger / OpenAPI",
      "PostgreSQL",
      "Authentication",
      "Authorization",
      "Role-based Access Control",
    ],
  },
  {
    icon: "backendArch",
    label: "Kiến trúc Backend",
    items: [
      "Clean Architecture",
      "Domain / Application / Infrastructure / Presentation",
      "Dependency Inversion",
      "Use Case / Service Layer",
      "Repository Pattern",
      "DTO Mapping",
      "Validation Layer",
      "Centralized Error Handling",
      "API Response Consistency",
      "Scalable Backend Structure",
    ],
  },
  {
    icon: "ui",
    label: "UI / Animation",
    items: ["Framer Motion / Motion", "Lucide React", "shadcn/ui", "Responsive Design", "Design System"],
  },
  {
    icon: "architecture",
    label: "Kiến trúc & Chất lượng",
    items: [
      "Component-based Architecture",
      "Feature-based Structure",
      "Reusable UI Components",
      "Clean Code",
      "Scalable Folder Structure",
      "Performance Optimization",
      "Accessibility",
      "SEO cơ bản",
    ],
  },
  {
    icon: "tools",
    label: "Công cụ",
    items: ["Git", "GitHub", "Vite", "pnpm / npm", "Vercel / Netlify"],
  },
];

/* ----------------------------- Quy trình & Kiến trúc --------------------- */
export const architecturePrinciples = {
  eyebrow: "Quy trình & kiến trúc",
  title: "Cách tôi xây dựng dự án",
  description:
    "Một quy trình rõ ràng giúp dự án dễ bàn giao, dễ mở rộng và ổn định qua thời gian.",
  workflow: [
    "Phân tích yêu cầu trước khi bắt tay vào code",
    "Tách component rõ ràng theo trách nhiệm",
    "Quản lý dữ liệu tĩnh trong file config/data",
    "Tối ưu responsive cho mobile, tablet, desktop",
    "Tối ưu animation vừa đủ, không gây nặng trang",
    "Kiểm tra build, lỗi type và import thừa",
    "Viết code dễ bàn giao và dễ mở rộng",
  ],
  patterns: [
    "Clean Architecture",
    "Layered Architecture",
    "MVC Architecture",
    "REST API Architecture",
    "Domain Layer",
    "Application Layer",
    "Infrastructure Layer",
    "Presentation / API Layer",
    "Repository Pattern",
    "DTO-based Contracts",
    "Dependency Injection",
    "Separation of Concerns",
    "Authentication / Authorization",
    "Role-based Access Control",
  ],
} as const;

/* ----------------------------- Dự án (GitHub) ---------------------------- */
/**
 * Tuyển chọn các dự án full-stack / web tiêu biểu từ GitHub:
 * https://github.com/hoaikhoitran
 * 👉 Chỉ giữ lại dự án thể hiện rõ năng lực (full-stack, Clean Architecture,
 *    ASP.NET Core API, frontend hiện đại...). Bỏ qua các project CRUD/cơ bản,
 *    project học tập nhỏ. Cập nhật danh sách khi có dự án mới đáng giới thiệu.
 */
export interface Project {
  title: string;
  description: string;
  tech: readonly string[];
  /** Link mã nguồn (GitHub) */
  href: string;
  /** Link bản demo / production (nếu có) — hiển thị dưới dạng nút CTA */
  demo?: string;
  /** Đánh dấu dự án nổi bật để hiển thị lớn hơn */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Sportico Platform",
    description:
      "Nền tảng thể thao full-stack với các luồng đặt lịch thực tế, kết nối người dùng và dịch vụ. Backend xây dựng bằng ASP.NET Core theo Clean Architecture, dùng Entity Framework Core và PostgreSQL để thiết kế cơ sở dữ liệu quan hệ, kèm xác thực và phân quyền người dùng. Frontend hiện đại tích hợp qua RESTful API, hướng tới hệ thống dễ mở rộng.",
    tech: [
      "ASP.NET Core",
      ".NET",
      "Entity Framework Core",
      "PostgreSQL",
      "RESTful API",
      "Swagger / OpenAPI",
      "Authentication & Authorization",
      "Role-based Access Control",
      "Clean Architecture",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    href: "https://github.com/hoaikhoitran/sportico-platform",
    demo: "https://sportico-fe.vercel.app/",
    featured: true,
  },
  {
    title: "Academic Document RAG System",
    description:
      "Hệ thống ASP.NET Core MVC phân lớp, hỗ trợ quản lý tài liệu học thuật, tổ chức khoá học và hỏi đáp bằng AI theo phương pháp Retrieval-Augmented Generation (RAG). Thể hiện việc tách lớp rõ ràng và xử lý nghiệp vụ thực tế.",
    tech: ["ASP.NET Core MVC", "C#", "Entity Framework Core", "Layered Architecture", "RAG", "AI"],
    href: "https://github.com/hoaikhoitran/academic-document-rag-system",
  },
];

/* ----------------------------- Vì sao chọn FNK Tech ---------------------- */
export type WhyChooseIcon =
  | "cost"
  | "support"
  | "maintain"
  | "consult"
  | "scale"
  | "fit";

export interface WhyChooseReason {
  icon: WhyChooseIcon;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  /** Nhãn chi phí theo hướng tư vấn — KHÔNG dùng con số / giá cố định. */
  tagline: string;
  description: string;
  /** Nhãn nút kêu gọi liên hệ cho gói này. */
  cta: string;
  featured?: boolean;
}

export const whyChoose = {
  eyebrow: "Vì sao chọn FNK Tech",
  title: "Đối tác phát triển sản phẩm đáng tin cậy",
  description:
    "Chúng tôi ưu tiên giải pháp phù hợp ngân sách, đồng hành lâu dài và hỗ trợ tận tình — thay vì bán giải pháp đắt nhất.",
  reasons: [
    {
      icon: "cost",
      title: "Chi phí hợp lý",
      description: "Báo giá minh bạch, tối ưu theo ngân sách thực tế của bạn.",
    },
    {
      icon: "support",
      title: "Hỗ trợ tận tình",
      description: "Phản hồi nhanh, đồng hành từ ý tưởng đến khi sản phẩm vận hành.",
    },
    {
      icon: "maintain",
      title: "Bảo trì sau bàn giao",
      description: "Tiếp tục hỗ trợ, sửa lỗi và cập nhật sau khi dự án hoàn thành.",
    },
    {
      icon: "consult",
      title: "Tư vấn miễn phí",
      description: "Trao đổi và tư vấn giải pháp phù hợp trước khi bắt đầu, không mất phí.",
    },
    {
      icon: "scale",
      title: "Từ landing page đến hệ thống lớn",
      description: "Nhận dự án nhỏ, vừa và lớn — từ trang đơn giản đến web app phức tạp.",
    },
    {
      icon: "fit",
      title: "Phù hợp sinh viên, startup & doanh nghiệp",
      description: "Linh hoạt cho đồ án sinh viên, MVP startup và hộ kinh doanh nhỏ.",
    },
  ] satisfies WhyChooseReason[],
  trust: [
    "Không chỉ bàn giao sản phẩm, chúng tôi đồng hành trong suốt quá trình vận hành.",
    "Hỗ trợ nhanh chóng khi khách hàng gặp vấn đề.",
    "Ưu tiên giải pháp phù hợp ngân sách thay vì bán giải pháp đắt nhất.",
  ],
  pricing: {
    label: "Chi phí & báo giá",
    note: "Không áp dụng một mức giá cố định cho mọi dự án — chi phí được tư vấn riêng theo nhu cầu, phù hợp ngân sách sinh viên, startup, cá nhân và doanh nghiệp nhỏ.",
    plans: [
      {
        name: "Landing page",
        tagline: "Tư vấn riêng theo nhu cầu",
        description: "Trang một trang giới thiệu / bán hàng, tối ưu tốc độ và chuyển đổi.",
        cta: "Nhận tư vấn",
      },
      {
        name: "Website doanh nghiệp",
        tagline: "Báo giá linh hoạt theo phạm vi",
        description: "Website nhiều trang, quản trị nội dung, chuẩn SEO cơ bản.",
        cta: "Trao đổi nhu cầu",
        featured: true,
      },
      {
        name: "Web app theo yêu cầu",
        tagline: "Báo giá sau khi trao đổi",
        description: "Hệ thống quản lý, đặt lịch, API & backend .NET theo nghiệp vụ.",
        cta: "Liên hệ báo giá",
      },
    ] satisfies PricingPlan[],
  },
} as const;
