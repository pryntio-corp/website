import MouseMoveEffect from "@/components/mouse-move-effect";
import { ThemeProvider } from "@/components/theme-provider";
import React from "react";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <MouseMoveEffect />
        {children}
      </ThemeProvider>
    </>
  );
}
