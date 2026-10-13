"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/Components/ui/sidebar";
import { ChartNoAxesCombined,   PackageCheck, PencilRuler, Settings,  } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export function CreatorSidebar() {
  const items = [
    {
      title: "Product Library",
      href: "/dashboard/creator/library",
      icon: PackageCheck,
    },
    { title: "Drafts", href: "/dashboard/creator/drafts", icon: PencilRuler },
    { title: "Analytics", href: "/dashboard/creator/analytics", icon: ChartNoAxesCombined},
    { title: "Settings", href: "/dashboard/creator/settings", icon: Settings },
  ];
  const pathname = usePathname();
  return (
    <Sidebar className="mt-20">
      <SidebarHeader className="text-3xl" />
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroupLabel className="font-bold tracking-tighter text-xl">
       Creator
        </SidebarGroupLabel>
        <SidebarGroup />
        <SidebarMenu className="flex flex-col gap-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton isActive={pathname === item.href}>
                <Link href={item.href} className="flex items-center gap-2">
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
