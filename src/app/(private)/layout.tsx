'use client'

import AppSidebar from "@/components/sections/SidebarApp";
import { ThemeProvider } from "@/components/theme-provider";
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
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex flex-col w-full min-h-screen">
            <SidebarProvider>
              <AppSidebar/>
              <SidebarInset>
                <div className="flex w-full h-full xs:h-[95vh]">
                  <div className="container flex flex-col mx-5 py-5 gap-4 overflow-y-auto">
                    {children}
                  </div>
                </div>
              </SidebarInset>
            </SidebarProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}