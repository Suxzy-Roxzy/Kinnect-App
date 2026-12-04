import { BarChart3, Settings, User } from "lucide-react";

export const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", active: true, href: "/" },
  { icon: Settings, label: "Organization", href: "/manage-expenses" },
  { icon: User, label: "Manage Profile", href: "/profile" },
];
