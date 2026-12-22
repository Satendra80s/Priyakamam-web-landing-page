import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MessageSquareCode,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { IconName } from '../../types/site';

const ICON_MAP: Record<IconName, React.ComponentType<{ className?: string }>> = {
  Code2,
  Database,
  Cloud,
  Layers,
  Workflow,
  Server,
  Cpu,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  GitBranch,
  BarChart3,
  Zap,
  Users,
  Award,
  Compass,
  MessageSquareCode,
  Briefcase,
  BookOpen,
};

export const AVAILABLE_ICON_NAMES: IconName[] = Object.keys(ICON_MAP) as IconName[];

export function IconRenderer({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const Comp = ICON_MAP[name] ?? Database;
  return <Comp className={className} />;
}
