'use client'

import AppSidebar from "@/components/sections/SidebarApp";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

interface IApplication {
  children: ReactNode;
}

export default function PrivateLayout({children}: IApplication) {
  const pathname = usePathname()

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
          <div className="flex-1 flex-col w-full min-h-screen">
            <SidebarProvider>
              <AppSidebar/>
              <SidebarInset>
                <div className="flex-1 w-full h-full xs:h-[95vh] border-l-[1px] border-l-gray-400">
                  <div className="flex flex-col overflow-y-auto">
                    <div className="flex w-full h-12 md:h-16 mb-5 bg-primary"></div>
                    <div className="flex w-full h-full p-5">
                      {children}
                    </div>
                  </div>
                </div>
              </SidebarInset>
            </SidebarProvider>
          </div>
      </body>
    </html>
  );
}