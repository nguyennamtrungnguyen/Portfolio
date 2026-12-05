import {
  Activity,
  Blocks,
  Bot,
  Boxes,
  CloudUpload,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  KeyRound,
  Layers,
  Layout,
  Network,
  PenTool,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';
import type { CategoryIconKey, SkillIconKey } from '@/data/skills';
import { GitHubIcon } from './SocialIcons';

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: CategoryIconKey;
  className?: string;
}) {
  switch (name) {
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'layout':
      return <Layout className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
  }
}

export function SkillIcon({
  name,
  className = 'w-3.5 h-3.5',
}: {
  name: SkillIconKey;
  className?: string;
}) {
  switch (name) {
    case 'java':
      return <Cpu className={className} aria-hidden="true" />;
    case 'typescript':
    case 'javascript':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'sql':
    case 'mysql':
    case 'postgresql':
    case 'mongodb':
      return <Database className={className} aria-hidden="true" />;
    case 'redis':
      return <Zap className={className} aria-hidden="true" />;
    case 'springboot':
      return <Server className={className} aria-hidden="true" />;
    case 'springsecurity':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'gateway':
      return <Network className={className} aria-hidden="true" />;
    case 'modulith':
      return <Blocks className={className} aria-hidden="true" />;
    case 'springai':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'restapi':
      return <Webhook className={className} aria-hidden="true" />;
    case 'jwt':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'resilience4j':
      return <Activity className={className} aria-hidden="true" />;
    case 'react':
    case 'reactnative':
      return <Layers className={className} aria-hidden="true" />;
    case 'redux':
      return <Boxes className={className} aria-hidden="true" />;
    case 'tailwind':
    case 'mui':
      return <Layout className={className} aria-hidden="true" />;
    case 'figma':
      return <PenTool className={className} aria-hidden="true" />;
    case 'expo':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'rabbitmq':
      return <Radio className={className} aria-hidden="true" />;
    case 'docker':
    case 'dockercompose':
      return <Container className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <GitHubIcon className={className} />;
    case 'vercel':
      return <CloudUpload className={className} aria-hidden="true" />;
    default:
      return <Terminal className={className} aria-hidden="true" />;
  }
}

export { Bot };
