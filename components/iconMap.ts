import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  GraduationCap,
  HandHeart,
  Heart,
  Home,
  IdCard,
  Layers,
  Palette,
  Sprout,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const chipIcons = {
  growth: Sprout,
  people: GraduationCap,
  staff: IdCard,
} satisfies Record<string, LucideIcon>;

export const serviceIcons = {
  education: BookOpen,
  work: Briefcase,
  home: Home,
  craft: Palette,
  family: HandHeart,
  community: Users,
} satisfies Record<string, LucideIcon>;

export const impactIcons = {
  people: Users,
  centres: Building2,
  years: CalendarDays,
} satisfies Record<string, LucideIcon>;

export const whyIcons = {
  heart: Heart,
  growth: TrendingUp,
  path: Layers,
  badge: BadgeCheck,
  hands: HandHeart,
} satisfies Record<string, LucideIcon>;
