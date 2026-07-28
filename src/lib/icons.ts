import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  Building2,
  Euro,
  FileText,
  GraduationCap,
  Globe2,
  HeartPulse,
  Home,
  Landmark,
  Mountain,
  Plane,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
} from "lucide-react";

// Icons are stored in the DB by name (a component can't live in a row).
export const iconMap: Record<string, LucideIcon> = {
  Award,
  Briefcase,
  Building2,
  Euro,
  FileText,
  GraduationCap,
  Globe2,
  HeartPulse,
  Home,
  Landmark,
  Mountain,
  Plane,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
};

export const ICON_NAMES = Object.keys(iconMap).sort();

export const getIcon = (name?: string | null): LucideIcon =>
  (name && iconMap[name]) || FileText;
