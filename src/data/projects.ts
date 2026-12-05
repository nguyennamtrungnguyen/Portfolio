import type { LocalizedText } from '@/shared/types';

export interface ProjectModuleHighlight {
  label: LocalizedText;
  detail: LocalizedText;
}

export interface FeaturedProject {
  id: string;
  name: string;
  subtitle: LocalizedText;
  role: LocalizedText;
  team: LocalizedText;
  description: LocalizedText;
  techStack: string[];
  githubUrl: string;
  /** Để trống hoặc undefined nếu chưa có link demo thật - giao diện sẽ tự ẩn nút Demo */
  demoUrl?: string;
  /** Để trống hoặc undefined nếu chưa có ảnh chụp màn hình thật - giao diện sẽ tự ẩn khung ảnh */
  imageUrl?: string;
  imageAlt?: LocalizedText;
  isSpotlight?: boolean;
  architectureHighlights?: ProjectModuleHighlight[];
}

export interface SecondaryProject {
  id: string;
  name: string;
  tag: LocalizedText;
  githubUrl: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'mego',
    name: 'MeGo',
    subtitle: {
      vi: 'Multi-Vendor Hotel Booking Platform (Microservices)',
      en: 'Multi-Vendor Hotel Booking Platform (Microservices)',
    },
    role: {
      vi: 'Team Leader, Backend & AI Developer',
      en: 'Team Leader, Backend & AI Developer',
    },
    team: {
      vi: 'Team 5 người',
      en: 'Team of 5',
    },
    description: {
      vi: 'Nền tảng đặt phòng khách sạn nhiều nhà cung cấp cho 4 vai trò (Guest, Customer, Partner, Admin). Xây dựng theo kiến trúc microservices gồm API Gateway, core service, AI service (tìm kiếm khách sạn theo ngữ nghĩa & chatbot RAG) và tracking service; giao tiếp bất đồng bộ bằng Transactional Outbox + RabbitMQ cùng Resilience4j, đóng gói qua Docker Compose.',
      en: 'Multi-vendor hotel booking platform supporting 4 roles (Guest, Customer, Partner, Admin). Engineered on a microservices architecture combining an API Gateway, core service, AI service (semantic hotel search & RAG chatbot), and tracking service, communicating via Transactional Outbox + RabbitMQ with Resilience4j on Docker Compose.',
    },
    techStack: [
      'Java 21',
      'Spring Boot',
      'Spring AI',
      'React 19',
      'Redux Toolkit',
      'TypeScript',
      'PostgreSQL + pgvector',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Docker',
    ],
    githubUrl: 'https://github.com/nguyennamtrungnguyen/MEGO-Multi-Vendor-Hotel-Booking-Platform',
    isSpotlight: true,
    architectureHighlights: [
      {
        label: { vi: 'API Gateway & Auth', en: 'API Gateway & Auth' },
        detail: {
          vi: 'Spring Cloud Gateway, xác thực JWT tập trung',
          en: 'Spring Cloud Gateway, centralized JWT auth',
        },
      },
      {
        label: { vi: 'Core & Tracking Services', en: 'Core & Tracking Services' },
        detail: {
          vi: 'Spring Modulith (MariaDB) & Tracking service (MongoDB)',
          en: 'Spring Modulith (MariaDB) & Tracking service (MongoDB)',
        },
      },
      {
        label: { vi: 'AI Semantic Search & RAG', en: 'AI Semantic Search & RAG' },
        detail: {
          vi: 'Spring AI + Gemini + pgvector gợi ý khách sạn & chatbot',
          en: 'Spring AI + Gemini + pgvector hotel search & RAG chatbot',
        },
      },
      {
        label: { vi: 'Messaging & Resilience', en: 'Messaging & Resilience' },
        detail: {
          vi: 'Transactional Outbox + RabbitMQ, Resilience4j, Docker Compose',
          en: 'Transactional Outbox + RabbitMQ, Resilience4j, Docker Compose',
        },
      },
    ],
    // imageUrl: '/projects/mego.png',
    // demoUrl: '',
  },
  {
    id: 'joblink',
    name: 'JobLink',
    subtitle: {
      vi: 'Professional Social Network & Recruitment Platform',
      en: 'Professional Social Network & Recruitment Platform',
    },
    role: {
      vi: 'Mobile/Frontend Developer',
      en: 'Mobile/Frontend Developer',
    },
    team: {
      vi: 'Team 2 người',
      en: 'Team of 2',
    },
    description: {
      vi: 'Hệ thống hai ứng dụng mobile JobLink User và JobLink Chat xây dựng theo kiến trúc feature-based phục vụ Guest, Candidate và Recruiter. Tích hợp xử lý tập trung các mã lỗi API (401, 403, 429) và kết nối với backend Spring Boot.',
      en: 'Dual mobile apps (JobLink User and JobLink Chat) organized around feature-based architecture for Guest, Candidate, and Recruiter roles. Handles API status errors (401, 403, 429) cleanly and integrates with a Spring Boot backend.',
    },
    techStack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Redux Toolkit',
      'expo-router',
      'Spring Boot',
    ],
    githubUrl: 'https://github.com/nguyennamtrungnguyen/JobLink-Connect-Talent-with-Opportunity',
    // imageUrl: '/projects/joblink.png',
    // demoUrl: '',
  },
  {
    id: 'dailyzone',
    name: 'DailyZone',
    subtitle: {
      vi: 'Multi-vendor E-commerce Platform',
      en: 'Multi-vendor E-commerce Platform',
    },
    role: {
      vi: 'Full-stack Developer',
      en: 'Full-stack Developer',
    },
    team: {
      vi: 'Dự án cá nhân',
      en: 'Personal Project',
    },
    description: {
      vi: 'Hệ thống thương mại điện tử đa nhà bán cho Customer, Seller và Admin gồm web React (deploy trên Vercel), app React Native và một REST API Spring Boot (Spring Security, JWT, MySQL). Có dashboard quản trị riêng và tích hợp thanh toán VNPay, MoMo, ZaloPay, Stripe, COD.',
      en: 'Multi-vendor e-commerce ecosystem for Customer, Seller, and Admin featuring a React web app (deployed on Vercel), React Native mobile app, and a unified Spring Boot REST API (Spring Security, JWT, MySQL) with Seller/Admin dashboards and VNPay, MoMo, ZaloPay, Stripe, and COD.',
    },
    techStack: [
      'React',
      'React Native',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'VNPay',
      'MoMo',
      'ZaloPay',
      'Stripe',
      'Vercel',
    ],
    githubUrl: 'https://github.com/nguyennamtrungnguyen/Ecommerce-DailyZone-Cross-Platform',
    // imageUrl: '/projects/dailyzone.png',
    // demoUrl: '',
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    id: 'train-ticket-management',
    name: 'Train-Ticket-Management',
    tag: {
      vi: 'Java • Hệ thống bán vé ga tàu (môn Phát triển ứng dụng)',
      en: 'Java • Train station ticketing system (Application Development course)',
    },
    githubUrl: 'https://github.com/nguyennamtrungnguyen/Train-Ticket-Management',
  },
  {
    id: 'ecommerce-react-tailwind',
    name: 'E-Commerce-React-Tailwind',
    tag: {
      vi: 'JavaScript',
      en: 'JavaScript',
    },
    githubUrl: 'https://github.com/nguyennamtrungnguyen/E-Commerce-React-Tailwind',
  },
  {
    id: 'game-2d-goku-survival',
    name: 'Game-2D-Goku-Survival',
    tag: {
      vi: 'Java',
      en: 'Java',
    },
    githubUrl: 'https://github.com/nguyennamtrungnguyen/Game-2D-Goku-Survival',
  },
];
