import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pryntio - Soluções Inteligentes",
  description: "Pryntio oferece soluções inovadoras e eficientes para empresas modernas.",
  authors: [{name: "Ludriano Washington", url: "https://ludrianowashington.vercel.app"}],
  keywords: ["Pryntio", "Soluções Inteligentes", "Inovação", "Eficiência", "Sistemas para gráfica", "Sistemas para impressão",
     "Tecnologia", "Gráfica", "Gestão de Gráfica", "Gestor", "Impressão", "Impressão Digital", "Impressão Offset",
     "Impressão Gráfica", "Comunicação Visual", "Dono de Gráfica", "Dono de Grafica Digital", "Dono de Grafica Offset"],

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
