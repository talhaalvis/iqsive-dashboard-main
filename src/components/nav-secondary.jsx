"use client"

import * as React from "react"
import { useRouter } from "next/navigation" // Router redirect ke liye
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link";

export function NavSecondary({
  items,
  ...props
}) {
  const router = useRouter();

  const handleLogout = (e) => {
    e.preventDefault(); // Link ka default behavior roken
    
    // 1. LocalStorage clear karein
    localStorage.clear();
    
    // 2. Dashboard se login page par bhej dein
    router.push("/login");
  };

  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild size="sm" className="hover:bg-[#81E541] hover:text-black">
                {/* 3. Conditional Check: Agar title Logout hai toh onClick lagao */}
                {item.title === "Logout" ? (
                  <button onClick={handleLogout} className="flex w-full items-center gap-2">
                    <item.icon className="size-4" />
                    <span>{item.title}</span>
                  </button>
                ) : (
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
