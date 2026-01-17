"use client"

import * as React from "react"
import {
  Command,
  LayoutDashboard,
  FileText,
  Users,
  FolderOpen,
  Settings,
  LogOut,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {

navItems :[
  {
    title: "Dashboard",
    url: "#",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Posts",
    url: "/posts",
    icon: FileText,
  },
  {
    title: "Authors/User",
    url: "/users",
    icon: Users,
  },
  {
    title: "Categories",
    url: "#",
    icon: FolderOpen,
  },
],

footerItems :[
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
  {
    title: "Logout",
    url: "#",
    icon: LogOut,
  },
]

 
}

export function AppSidebar({
  ...props
}) {
  const [role, setRole] = React.useState(null);
  React.useEffect(() => {
    // 1. LocalStorage se role nikalna
    const savedRole = localStorage.getItem("userRole");
    setRole(savedRole);
  }, []);
  const filteredNavItems = data.navItems.filter((item) => {
    // Agar item ka title "Authors/User" hai, toh check karo ke role 'superadmin' hai ya nahi
    if (item.title === "Authors/User") {
      return role === "superadmin"; 
    }
    // Baaki saare items sab ko dikhenge
    return true;
  });
  return (
    <Sidebar  
      variant="inset" 
      className="bg-[#072021] border-[#0a2f33] text-white"
      {...props}
    >
      <SidebarHeader className="bg-[#072021]">
        {/* ... rest of your code */}
      </SidebarHeader>
      <SidebarContent className="bg-[#072021] ">
        <NavMain items={filteredNavItems} />
      </SidebarContent>
      <SidebarFooter className="bg-[#072021]">
        <NavSecondary items={data.footerItems} />
      </SidebarFooter>
    </Sidebar>
  );
}
