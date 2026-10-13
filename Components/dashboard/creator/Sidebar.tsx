"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/Components/ui/avatar";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/Components/ui/sidebar";

import {
  ChartNoAxesCombined,
  PackageCheck,
  PencilRuler,
  Settings,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function CreatorSidebar() {
  const pathname = usePathname();

  const items = [
    {
      title: "Product Library",
      href: "/dashboard/creator/library",
      icon: PackageCheck,
    },
    {
      title: "Drafts",
      href: "/dashboard/creator/drafts",
      icon: PencilRuler,
    },
    {
      title: "Analytics",
      href: "/dashboard/creator/analytics",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Settings",
      href: "/dashboard/creator/settings",
      icon: Settings,
    },
  ];

  return (
<Sidebar className="mt-19 h-[calc(100svh-4.75rem)]" collapsible="icon">
      <SidebarHeader>
        <div className="flex h-16 items-center px-5">
          <SidebarGroupLabel className="px-4 text-xl font-bold tracking-tighter text-white">
            Creator
          </SidebarGroupLabel>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="flex flex-col gap-2 p-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
           
                isActive={pathname === item.href}
                tooltip={item.title}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-2"
                >
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
            
              className="h-auto py-2"
              tooltip="Creator profile"
            >
              <Link
                href="/dashboard/creator/settings"
                className="flex items-center gap-3"
              >
                <Avatar className="h-10 w-10 shrink-0 rounded-full">
                  <AvatarImage
                    src="/images/cat.png"
                    alt="Creator"
                  />
                  <AvatarFallback>CR</AvatarFallback>
                </Avatar>

                <div className="flex min-w-0 flex-col gap-0.5 text-left">
                  <span className="truncate font-semibold">
                    Creator Name
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    Creator Account
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}