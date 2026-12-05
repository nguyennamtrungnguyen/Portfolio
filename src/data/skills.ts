import type { LocalizedText } from '@/shared/types';

export type SkillIconKey =
  | 'java'
  | 'typescript'
  | 'javascript'
  | 'sql'
  | 'springboot'
  | 'springsecurity'
  | 'gateway'
  | 'modulith'
  | 'springai'
  | 'restapi'
  | 'jwt'
  | 'resilience4j'
  | 'react'
  | 'redux'
  | 'tailwind'
  | 'mui'
  | 'figma'
  | 'reactnative'
  | 'expo'
  | 'mysql'
  | 'postgresql'
  | 'mongodb'
  | 'redis'
  | 'rabbitmq'
  | 'docker'
  | 'dockercompose'
  | 'git'
  | 'github'
  | 'vercel';

export type CategoryIconKey =
  | 'code'
  | 'server'
  | 'layout'
  | 'smartphone'
  | 'database'
  | 'workflow';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: CategoryIconKey;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: { vi: 'Ngôn ngữ lập trình', en: 'Languages' },
    subtitle: { vi: 'Nền tảng kiểu tĩnh & truy vấn dữ liệu', en: 'Core programming & query languages' },
    icon: 'code',
    skills: [
      { name: 'Java', icon: 'java' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    id: 'backend',
    title: { vi: 'Backend & Kiến trúc', en: 'Backend' },
    subtitle: { vi: 'Hệ sinh thái Spring, bảo mật & chịu lỗi', en: 'Spring ecosystem, security & resilience' },
    icon: 'server',
    skills: [
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Spring Security', icon: 'springsecurity' },
      { name: 'Spring Cloud Gateway', icon: 'gateway' },
      { name: 'Spring Modulith', icon: 'modulith' },
      { name: 'Spring AI', icon: 'springai' },
      { name: 'RESTful APIs', icon: 'restapi' },
      { name: 'JWT', icon: 'jwt' },
      { name: 'Resilience4j', icon: 'resilience4j' },
    ],
  },
  {
    id: 'frontend',
    title: { vi: 'Frontend & UI/UX', en: 'Frontend & UI/UX' },
    subtitle: { vi: 'Giao diện hiện đại, quản lý state & prototype', en: 'Modern UI, state management & prototyping' },
    icon: 'layout',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Redux Toolkit', icon: 'redux' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Material UI', icon: 'mui' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
  {
    id: 'mobile',
    title: { vi: 'Ứng dụng Mobile', en: 'Mobile' },
    subtitle: { vi: 'Phát triển đa nền tảng Android & iOS', en: 'Cross-platform mobile apps' },
    icon: 'smartphone',
    skills: [
      { name: 'React Native', icon: 'reactnative' },
      { name: 'Expo', icon: 'expo' },
    ],
  },
  {
    id: 'databases',
    title: { vi: 'Cơ sở dữ liệu', en: 'Databases' },
    subtitle: { vi: 'Quan hệ, NoSQL, Vector Search & Caching', en: 'Relational, NoSQL, Vector & Cache' },
    icon: 'database',
    skills: [
      { name: 'MySQL/MariaDB', icon: 'mysql' },
      { name: 'PostgreSQL (pgvector)', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
  {
    id: 'devops',
    title: { vi: 'Messaging & DevOps', en: 'Messaging & DevOps' },
    subtitle: { vi: 'Hàng đợi sự kiện, đóng gói & triển khai', en: 'Message broker, containers & deployment' },
    icon: 'workflow',
    skills: [
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'dockercompose' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
    ],
  },
];
