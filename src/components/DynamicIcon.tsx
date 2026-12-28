import {
  Activity,
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Cpu,
  Database,
  HardDrive,
  HelpCircle,
  Layers,
  Layout,
  Lightbulb,
  Save,
  Server,
  Shuffle,
  Smartphone,
  Sparkles,
  Terminal,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

// Explicit map of the icons used in src/data.ts. Importing the whole
// lucide-react namespace here defeats tree-shaking and ships ~1,500 icons
// to every visitor. When a new icon name is added in data.ts, add it here
// too, or it falls back to HelpCircle.
const ICONS: Record<string, LucideIcon> = {
  Activity,
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Layout,
  Lightbulb,
  Save,
  Server,
  Shuffle,
  Smartphone,
  Sparkles,
  Terminal,
  Wind,
  Workflow,
  Zap,
};

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function DynamicIcon({ name, className = '', size = 20 }: DynamicIconProps) {
  const IconComponent = ICONS[name];

  if (!IconComponent) {
    return <HelpCircle className={className} size={size} id={`fallback-icon-${name}`} />;
  }

  return <IconComponent className={className} size={size} id={`dynamic-icon-${name}`} />;
}
