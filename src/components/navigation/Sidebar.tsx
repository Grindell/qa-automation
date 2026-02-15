"use client"

import * as React from "react"
import { 
  Box, 
  LayoutDashboard, 
  UserCheck, 
  Table as TableIcon, 
  MousePointer2, 
  Layers,
  ExternalLink,
  FileText,
  Layout,
  Zap,
  ShieldCheck
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const navItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    qa: "nav_link_dashboard",
  },
  {
    title: "Practice Sandbox",
    url: "/practice",
    icon: ShieldCheck,
    qa: "nav_link_practice",
  },
  {
    title: "Auth Flow",
    url: "/auth-flow",
    icon: UserCheck,
    qa: "nav_link_auth_flow",
  },
  {
    title: "Data Table",
    url: "/data-table",
    icon: TableIcon,
    qa: "nav_link_data_table",
  },
  {
    title: "Infinite Scroll",
    url: "/infinite-scroll",
    icon: MousePointer2,
    qa: "nav_link_infinite_scroll",
  },
  {
    title: "Shadow DOM",
    url: "/shadow-dom",
    icon: Layers,
    qa: "nav_link_shadow_dom",
  },
  {
    title: "iFrames",
    url: "/iframes",
    icon: ExternalLink,
    qa: "nav_link_iframes",
  },
  {
    title: "File Ops",
    url: "/file-ops",
    icon: FileText,
    qa: "nav_link_file_ops",
  },
  {
    title: "Drag & Drop",
    url: "/drag-drop",
    icon: Layout,
    qa: "nav_link_drag_drop",
  },
  {
    title: "Dynamic Content",
    url: "/dynamic-content",
    icon: Zap,
    qa: "nav_link_dynamic_content",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-muted/50 p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Box size={18} />
          </div>
          <span className="font-bold tracking-tight text-lg group-data-[collapsible=icon]:hidden">
            TestBench
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} data-testid={item.qa}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
