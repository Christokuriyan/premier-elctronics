import React from "react";
import {
  Activity,
  AlertCircle,
  BatteryCharging,
  Bell,
  Box,
  Cable,
  Cpu,
  Droplets,
  Gauge,
  Lamp,
  Layers,
  Lightbulb,
  Monitor,
  Plug,
  Power,
  Radio,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  Wrench,
  Zap,
} from "lucide-react";

const ICONS = {
  ShieldCheck,
  Sun,
  Box,
  Layers,
  Gauge,
  BatteryCharging,
  Droplets,
  Power,
  Zap,
  Activity,
  Monitor,
  Sparkles,
  Radio,
  AlertCircle,
  Plug,
  Lightbulb,
  Cpu,
  Lamp,
  SlidersHorizontal,
  Cable,
  Volume2,
  Bell,
  Wrench,
  Settings,
} as const;

export function CategoryIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: string;
  className?: string;
}) {
  const Icon = ICONS[iconKey as keyof typeof ICONS] ?? Box;
  return <Icon className={className} />;
}
