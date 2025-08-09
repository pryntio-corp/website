import { Toaster } from "@/components/common/toast/toaster";
import MouseMoveEffect from "@/components/mouse-move-effect";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pryntio - Soluções Inteligentes",
  description: "Pryntio oferece soluções inovadoras e eficientes para empresas modernas.",
  authors: [{name: "Ludriano Washington", url: "https://ludrianowashington.vercel.app"}],
  keywords: ["Pryntio", "Soluções Empresariais", "CRM", "Gestão de Clientes", "Software Empresarial",
    "Automação de Vendas", "Gestão de Relacionamento", "Pipeline de Vendas", "Gestão de Negócios",
    "Produtividade Empresarial", "ERP", "Business Intelligence", "Automação de Marketing",
    "Sistema de Vendas", "Gestão Comercial", "Software B2B", "Análise de Dados", "Gestão de Leads"],

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <MouseMoveEffect />
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
