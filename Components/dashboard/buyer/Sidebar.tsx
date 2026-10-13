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
import { Download, Heart, Settings, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export function BuyerSidebar() {
  const items = [
    {
      title: "Purchases",
      href: "/dashboard/buyer/purchases",
      icon: ShoppingBag,
    },
    { title: "Wishlist", href: "/dashboard/buyer/wishlist", icon: Heart },
    { title: "Downloads", href: "/dashboard/buyer/downloads", icon: Download },
    { title: "Settings", href: "/dashboard/buyer/settings", icon: Settings },
  ];
  const pathname = usePathname();
  return (
    <Sidebar className="mt-20">
      <SidebarHeader className="text-3xl" />
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroupLabel className="font-bold tracking-tighter text-xl">
          Buyer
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
