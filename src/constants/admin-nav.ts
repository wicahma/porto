import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Briefcase,
  Award,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Articles",
    href: "/admin/articles",
    icon: FileText,
  },
  {
    label: "Projects",
    href: "/admin/projects",
    icon: Briefcase,
  },
  {
    label: "Experiences",
    href: "/admin/experiences",
    icon: Award,
  },
];

export const ADMIN_NAV_SIGN_OUT_ICON: LucideIcon = LogOut;
