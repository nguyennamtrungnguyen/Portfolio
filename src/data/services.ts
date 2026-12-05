import type { LocalizedText } from '@/shared/types';

export type ServiceIconKey = 'globe' | 'smartphone' | 'server' | 'bot';

export interface ServiceItem {
  id: string;
  icon: ServiceIconKey;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  techBadges: string[];
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SelectOption {
  value: string;
  label: LocalizedText;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'web-app',
    icon: 'globe',
    title: {
      vi: 'Website & Web App cho doanh nghiệp nhỏ',
      en: 'Websites & Web Apps for Small Businesses',
    },
    description: {
      vi: 'Thiết kế và phát triển website giới thiệu thương hiệu, trang bán hàng trực tuyến và hệ thống trang quản trị (Admin/Seller Dashboard) chuẩn responsive.',
      en: 'Designing and developing company showcase sites, online storefronts, and responsive Admin/Seller dashboards.',
    },
    deliverables: [
      { vi: 'Website giới thiệu & landing page chuẩn SEO', en: 'SEO-ready company websites & landing pages' },
      { vi: 'Web bán hàng có giỏ hàng, đặt đơn, quản lý sản phẩm', en: 'E-commerce storefronts with cart & order management' },
      { vi: 'Trang quản trị dữ liệu trực quan, dễ sử dụng', en: 'Clean, intuitive administration dashboards' },
    ],
    techBadges: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    id: 'mobile-app',
    icon: 'smartphone',
    title: {
      vi: 'Ứng dụng Mobile đa nền tảng',
      en: 'Cross-Platform Mobile Applications',
    },
    description: {
      vi: 'Xây dựng ứng dụng di động chạy trên cả Android và iOS từ một codebase thống nhất, kiến trúc rõ ràng, kết nối mượt với REST API.',
      en: 'Building mobile applications for both Android and iOS from a single clean codebase integrated with REST APIs.',
    },
    deliverables: [
      { vi: 'App khách hàng, mạng xã hội nội bộ hoặc đặt dịch vụ', en: 'Customer-facing, booking, or social mobile apps' },
      { vi: 'Điều hướng mượt với expo-router & quản lý phiên đăng nhập', en: 'Smooth navigation with expo-router & auth session handling' },
      { vi: 'Xử lý trạng thái mạng và lỗi API rõ ràng', en: 'Graceful loading states and API error handling' },
    ],
    techBadges: ['React Native', 'Expo', 'TypeScript', 'Redux Toolkit'],
  },
  {
    id: 'backend-api',
    icon: 'server',
    title: {
      vi: 'Backend API & Tích hợp thanh toán',
      en: 'Backend APIs & Payment Integration',
    },
    description: {
      vi: 'Phát triển hệ thống RESTful API bảo mật cho web/mobile, phân quyền theo vai trò và tích hợp sẵn các cổng thanh toán phổ biến.',
      en: 'Developing secure RESTful APIs for web and mobile clients with role-based access control and payment gateways.',
    },
    deliverables: [
      { vi: 'Xác thực & phân quyền với Spring Security, JWT', en: 'Authentication & RBAC with Spring Security and JWT' },
      { vi: 'Tích hợp thanh toán VNPay, MoMo, ZaloPay, Stripe', en: 'VNPay, MoMo, ZaloPay, and Stripe payment integration' },
      { vi: 'Thiết kế CSDL SQL/NoSQL & đóng gói Docker', en: 'SQL/NoSQL schema design & Dockerized deployment' },
    ],
    techBadges: ['Spring Boot', 'JWT', 'VNPay / MoMo / ZaloPay', 'Stripe'],
  },
  {
    id: 'ai-chatbot',
    icon: 'bot',
    title: {
      vi: 'Chatbot AI theo dữ liệu doanh nghiệp',
      en: 'Custom Business Data AI Chatbots (RAG)',
    },
    description: {
      vi: 'Xây dựng trợ lý ảo hỏi đáp và tìm kiếm theo ngữ nghĩa dựa trên tài liệu, danh mục sản phẩm hoặc quy định riêng của doanh nghiệp.',
      en: 'Building domain-specific Q&A assistants and semantic search powered by your own documents and product catalogs.',
    },
    deliverables: [
      { vi: 'Pipeline RAG truy xuất đúng dữ liệu nội bộ doanh nghiệp', en: 'RAG pipelines grounded in your business knowledge base' },
      { vi: 'Tìm kiếm theo ngữ nghĩa với Vector Database (pgvector)', en: 'Semantic search backed by PostgreSQL pgvector' },
      { vi: 'API sẵn sàng nhúng vào website hoặc ứng dụng hiện có', en: 'Clean API endpoints ready to embed in existing web/mobile apps' },
    ],
    techBadges: ['Spring AI', 'RAG', 'PostgreSQL pgvector', 'REST API'],
  },
];

export type SdlcIconKey =
  | 'requirements'
  | 'analysis'
  | 'architecture'
  | 'database'
  | 'figma'
  | 'code'
  | 'integration'
  | 'testing'
  | 'deploy';

export interface SdlcStep {
  step: string;
  icon: SdlcIconKey;
  title: LocalizedText;
  description: LocalizedText;
}

export interface MethodologyItem {
  id: 'agile' | 'waterfall';
  badge: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const sdlcSteps: SdlcStep[] = [
  {
    step: '01',
    icon: 'requirements',
    title: {
      vi: 'Tiếp nhận & thu thập yêu cầu',
      en: 'Requirement Gathering',
    },
    description: {
      vi: 'Làm rõ bài toán, mục tiêu sản phẩm, vai trò người dùng và các yêu cầu chức năng / phi chức năng.',
      en: 'Clarify problem statements, product goals, user roles, and functional / non-functional requirements.',
    },
  },
  {
    step: '02',
    icon: 'analysis',
    title: {
      vi: 'Phân tích nghiệp vụ',
      en: 'Business Analysis',
    },
    description: {
      vi: 'Xây dựng luồng nghiệp vụ, phân rã use case và xác định quy tắc xử lý cho từng tác nhân trong hệ thống.',
      en: 'Model business workflows, break down use cases, and define domain rules across user roles.',
    },
  },
  {
    step: '03',
    icon: 'architecture',
    title: {
      vi: 'Thiết kế hệ thống',
      en: 'System Architecture Design',
    },
    description: {
      vi: 'Lựa chọn kiến trúc phù hợp (Layered, Modular Monolith, Microservices), phân tách module và luồng giao tiếp.',
      en: 'Select appropriate architecture (Layered, Modular Monolith, Microservices), module boundaries, and communication flows.',
    },
  },
  {
    step: '04',
    icon: 'database',
    title: {
      vi: 'Thiết kế cơ sở dữ liệu & API',
      en: 'Database & API Design',
    },
    description: {
      vi: 'Chuẩn hóa lược đồ CSDL (SQL/NoSQL), định nghĩa hợp đồng RESTful API, phân quyền và mã phản hồi rõ ràng.',
      en: 'Design relational/NoSQL schemas and define clean RESTful API contracts, auth scopes, and status codes.',
    },
  },
  {
    step: '05',
    icon: 'figma',
    title: {
      vi: 'Thiết kế giao diện & Prototype (Figma)',
      en: 'UI Design & Figma Prototyping',
    },
    description: {
      vi: 'Dựng wireframe, thiết kế UI đồng nhất và tạo prototype tương tác trên Figma trước khi viết code giao diện.',
      en: 'Create wireframes, cohesive UI layouts, and interactive Figma prototypes before frontend implementation.',
    },
  },
  {
    step: '06',
    icon: 'code',
    title: {
      vi: 'Phát triển Frontend & Backend',
      en: 'Frontend & Backend Development',
    },
    description: {
      vi: 'Hiện thực hóa giao diện Web/Mobile (React, React Native) và xử lý nghiệp vụ Backend (Java Spring Boot).',
      en: 'Implement Web/Mobile interfaces (React, React Native) and backend business logic (Java Spring Boot).',
    },
  },
  {
    step: '07',
    icon: 'integration',
    title: {
      vi: 'Tích hợp hệ thống',
      en: 'System Integration',
    },
    description: {
      vi: 'Kết nối đồng bộ Frontend – Backend, tích hợp cổng thanh toán, dịch vụ AI, message broker và bên thứ ba.',
      en: 'Connect Frontend and Backend, payment gateways, AI services, message brokers, and external APIs.',
    },
  },
  {
    step: '08',
    icon: 'testing',
    title: {
      vi: 'Kiểm thử & sửa lỗi',
      en: 'Testing & Debugging',
    },
    description: {
      vi: 'Kiểm thử luồng chức năng, rà soát các trường hợp biên, xử lý mã lỗi API và tối ưu độ ổn định.',
      en: 'Validate functional flows, edge cases, and API error states while fixing bugs for reliable operation.',
    },
  },
  {
    step: '09',
    icon: 'deploy',
    title: {
      vi: 'Triển khai & bảo trì',
      en: 'Deployment & Maintenance',
    },
    description: {
      vi: 'Đóng gói Docker, triển khai lên môi trường thực tế (Vercel, Cloud), theo dõi vận hành và nâng cấp tính năng.',
      en: 'Containerize with Docker, deploy to production environments, monitor stability, and maintain features.',
    },
  },
];

export const sdlcMethodologies: MethodologyItem[] = [
  {
    id: 'agile',
    badge: 'Agile / Scrum',
    title: {
      vi: 'Phương pháp Agile / Scrum',
      en: 'Agile / Scrum Methodology',
    },
    description: {
      vi: 'Hiểu và áp dụng quy trình lặp tăng trưởng theo Sprint, quản lý backlog, phối hợp nhóm qua nhánh Git, review code và demo sản phẩm định kỳ.',
      en: 'Familiar with iterative Sprint cycles, backlog prioritization, branch-based Git collaboration, code reviews, and regular milestone demos.',
    },
  },
  {
    id: 'waterfall',
    badge: 'Waterfall Model',
    title: {
      vi: 'Mô hình Thác nước (Waterfall)',
      en: 'Waterfall Model',
    },
    description: {
      vi: 'Nắm vững quy trình phát triển tuần tự chặt chẽ qua từng giai đoạn: đặc tả yêu cầu, phân tích – thiết kế tài liệu, lập trình, kiểm thử và bàn giao.',
      en: 'Solid understanding of sequential phase-driven development across requirements specification, system design documentation, coding, testing, and delivery.',
    },
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: {
      vi: 'Trao đổi yêu cầu',
      en: 'Requirement Discovery',
    },
    description: {
      vi: 'Lắng nghe mục tiêu bài toán, đối tượng người dùng và các tính năng cốt lõi cần ưu tiên.',
      en: 'Understand your goals, target users, and core features that matter most.',
    },
  },
  {
    step: '02',
    title: {
      vi: 'Báo giá & thống nhất phạm vi',
      en: 'Scope & Proposal Alignment',
    },
    description: {
      vi: 'Chốt danh sách chức năng, giải pháp kỹ thuật phù hợp, chi phí và lộ trình từng mốc rõ ràng.',
      en: 'Agree on feature scope, technical approach, budget, and clear milestone deliverables.',
    },
  },
  {
    step: '03',
    title: {
      vi: 'Phát triển & demo theo từng giai đoạn',
      en: 'Iterative Development & Demos',
    },
    description: {
      vi: 'Xây dựng sản phẩm và gửi bản demo định kỳ để bạn theo dõi tiến độ, góp ý chỉnh sửa kịp thời.',
      en: 'Build in focused stages with regular live demos so you can review and refine early.',
    },
  },
  {
    step: '04',
    title: {
      vi: 'Bàn giao & hỗ trợ',
      en: 'Handover & Support',
    },
    description: {
      vi: 'Triển khai lên môi trường thực tế, bàn giao đầy đủ mã nguồn, tài liệu hướng dẫn và hỗ trợ vận hành.',
      en: 'Deploy to production, hand over clean source code and documentation, and assist post-launch.',
    },
  },
];

export const projectTypeOptions: SelectOption[] = [
  { value: 'website', label: { vi: 'Website / Web App', en: 'Website / Web App' } },
  { value: 'mobile', label: { vi: 'Mobile App (React Native)', en: 'Mobile App (React Native)' } },
  { value: 'backend', label: { vi: 'Backend / API / Thanh toán', en: 'Backend / API / Payments' } },
  { value: 'chatbot', label: { vi: 'Chatbot AI (RAG)', en: 'AI Chatbot (RAG)' } },
  { value: 'other', label: { vi: 'Khác (Thực tập / Hợp tác)', en: 'Other (Internship / Collaboration)' } },
];

export const budgetOptions: SelectOption[] = [
  { value: '', label: { vi: 'Chưa xác định / Cần tư vấn thêm', en: 'Not decided yet / Need consultation' } },
  { value: 'under-5m', label: { vi: 'Dưới 5 triệu VNĐ', en: 'Under 5M VND' } },
  { value: '5m-15m', label: { vi: '5 – 15 triệu VNĐ', en: '5M – 15M VND' } },
  { value: '15m-30m', label: { vi: '15 – 30 triệu VNĐ', en: '15M – 30M VND' } },
  { value: 'above-30m', label: { vi: 'Trên 30 triệu VNĐ', en: 'Above 30M VND' } },
];
