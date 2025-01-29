'use client'
import AppSidebar from "@/components/sections/SidebarApp";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface IApplication {
  children: ReactNode;
}

export default function AppLayout({children}: IApplication) {

  const pathname = usePathname()

  return (
    <div className="flex flex-col w-full min-h-screen">
      <SidebarProvider>
        <AppSidebar/>
        <SidebarInset>
          <div className="flex w-full h-full xs:h-[95vh]">
            <div className="container flex flex-col mx-auto py-5 gap-4 overflow-y-auto">
              {children}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}