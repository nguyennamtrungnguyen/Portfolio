import type { LocalizedText } from '@/shared/types';

export interface EducationInfo {
  university: LocalizedText;
  major: LocalizedText;
  graduation: LocalizedText;
}

export interface FocusHighlight {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface ProfileData {
  name: string;
  brandName: string;
  shortName: string;
  initials: string;
  logoUrl: string;
  /** Bật / tắt badge nhận dự án freelance trên Hero & Contact */
  availableForFreelance: boolean;
  freelanceBadge: LocalizedText;
  internshipBadge: LocalizedText;
  role: LocalizedText;
  headline: LocalizedText;
  shortBio: LocalizedText;
  education: EducationInfo;
  focusHighlights: FocusHighlight[];
  cvUrl: string;
  cvDocxUrl: string;
  cvDownloadName: string;
  avatarUrl: string;
  contacts: {
    email: string;
    phone: string;
    zaloUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    facebookUrl: string;
    portfolioUrl: string;
  };
  responseCommitment: LocalizedText;
}

export const profileData: ProfileData = {
  name: 'Nguyễn Nam Trung Nguyên',
  brandName: 'Adrian Nguyen',
  shortName: 'Adrian Nguyen',
  initials: 'AN',
  logoUrl: '/logo.webp',
  availableForFreelance: true,
  freelanceBadge: {
    vi: 'Available for freelance',
    en: 'Available for freelance',
  },
  internshipBadge: {
    vi: 'Open to Software Engineering Internship',
    en: 'Open to Software Engineering Internship',
  },
  role: {
    vi: 'Software Engineering Intern (Backend / Full-stack / Mobile) & Freelance Developer',
    en: 'Software Engineering Intern (Backend / Full-stack / Mobile) & Freelance Developer',
  },
  headline: {
    vi: 'Xây dựng ứng dụng Web, Mobile & Backend thực tiễn end-to-end',
    en: 'Building practical end-to-end Web, Mobile & Backend applications',
  },
  shortBio: {
    vi: 'Sinh viên năm cuối ngành Kỹ thuật phần mềm, tập trung Java Spring Boot, React và React Native, thích xây dựng tính năng end-to-end trên web và mobile.',
    en: 'Final-year Software Engineering student focused on Java Spring Boot, React, and React Native, passionate about building end-to-end features across web and mobile.',
  },
  education: {
    university: {
      vi: 'Đại học Công nghiệp TP.HCM (IUH)',
      en: 'Industrial University of Ho Chi Minh City (IUH)',
    },
    major: {
      vi: 'Ngành Kỹ thuật phần mềm',
      en: 'Major in Software Engineering',
    },
    graduation: {
      vi: 'Dự kiến tốt nghiệp: 2027',
      en: 'Expected graduation: 2027',
    },
  },
  focusHighlights: [
    {
      id: 'backend',
      title: {
        vi: 'Backend & Kiến trúc hệ thống',
        en: 'Backend & System Architecture',
      },
      description: {
        vi: 'Thiết kế RESTful API, phân quyền bảo mật với Spring Security & JWT, kiến trúc Spring Modulith và Microservices giao tiếp qua RabbitMQ.',
        en: 'Designing RESTful APIs, authentication with Spring Security & JWT, and Spring Modulith / Microservices communicating over RabbitMQ.',
      },
      tags: ['Java', 'Spring Boot', 'Spring Cloud Gateway', 'RabbitMQ'],
    },
    {
      id: 'web-mobile',
      title: {
        vi: 'Frontend Web & Cross-Platform Mobile',
        en: 'Web Frontend & Cross-Platform Mobile',
      },
      description: {
        vi: 'Phát triển giao diện web hiện đại với React, TypeScript, Tailwind CSS và ứng dụng di động đa nền tảng bằng React Native, Expo.',
        en: 'Building responsive web interfaces with React, TypeScript, Tailwind CSS and cross-platform mobile apps with React Native and Expo.',
      },
      tags: ['React', 'React Native', 'Expo', 'TypeScript'],
    },
    {
      id: 'ai-rag',
      title: {
        vi: 'Tích hợp AI & Thanh toán thực tế',
        en: 'Practical AI & Payment Integration',
      },
      description: {
        vi: 'Ứng dụng Spring AI và PostgreSQL pgvector cho tìm kiếm ngữ nghĩa, chatbot RAG và tích hợp các cổng thanh toán VNPay, MoMo, ZaloPay, Stripe.',
        en: 'Applying Spring AI and PostgreSQL pgvector for semantic search, RAG chatbots, and integrating VNPay, MoMo, ZaloPay, and Stripe.',
      },
      tags: ['Spring AI', 'pgvector', 'RAG', 'Payment Gateways'],
    },
  ],
  cvUrl: '/Nguyen_Nam_Trung_Nguyen_Software_Engineer_Intern.pdf',
  cvDocxUrl: '/Nguyen_Nam_Trung_Nguyen_Software_Engineer_Intern.docx',
  cvDownloadName: 'Nguyen_Nam_Trung_Nguyen_Software_Engineer_Intern.pdf',
  avatarUrl: '/avatar.jpg',
  contacts: {
    email: 'nguyennamtrungnguyen@gmail.com',
    phone: '0825570615',
    zaloUrl: 'https://www.zalo.com/profile.php?phone=0825570615',
    githubUrl: 'https://github.com/nguyennamtrungnguyen/',
    linkedinUrl: 'https://www.linkedin.com/in/nguy%C3%AAn-nguy%E1%BB%85n-nam-trung-8687a9381/',
    facebookUrl: 'https://www.facebook.com/trungnguyen1501.05',
    portfolioUrl: 'https://nguyennamtrungnguyen.vercel.app',
  },
  responseCommitment: {
    vi: 'Mình sẽ phản hồi sớm nhất có thể',
    en: 'I will get back to you as soon as possible',
  },
};

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export const navItems: NavItem[] = [
  { id: 'about', href: '#about', label: { vi: 'Giới thiệu', en: 'About' } },
  { id: 'skills', href: '#skills', label: { vi: 'Tech Stack', en: 'Skills' } },
  { id: 'projects', href: '#projects', label: { vi: 'Dự án', en: 'Projects' } },
  { id: 'services', href: '#services', label: { vi: 'Dịch vụ', en: 'Services' } },
  { id: 'process', href: '#process', label: { vi: 'Quy trình', en: 'Process' } },
];
