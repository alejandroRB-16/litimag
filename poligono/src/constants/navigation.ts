import {
  FileBadge,
  LayoutDashboard,
  Shield,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { routes } from "@/lib/routes";

export const memberNavigation = routes.filter((route) => route.area === "member");
export const adminNavigation = routes.filter((route) => route.area === "admin");

export const sectionIcons: Record<string, LucideIcon> = {
  General: LayoutDashboard,
  Afiliaciones: Shield,
  Carnets: FileBadge,
  Usuarios: Users,
  Armas: Shield,
  Torneos: Trophy,
  Clubes: Users,
};
