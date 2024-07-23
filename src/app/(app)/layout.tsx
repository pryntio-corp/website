'use client'
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { ReactNode } from "react";

export default function AppLayout({children}: Readonly<{children:ReactNode}>) {
  const router = usePathname()

  return (
    <div className="flex flex-col w-full h-screen">
      <header className="flex w-full h-[10vh] sm:h-[5vh] bg-primary items-center px-4">
        <h1 className="text-white">DeepScore - Social Analytics</h1>
      </header>
      <div className="flex w-full h-full sm:h-[95vh]">
        <div className="flex flex-col w-[80%] md:max-w-48 h-full bg-secondary-foreground">
          <nav>
            <ul className="flex flex-col p-2">
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/home'>Home</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/pesquisa'>Pesquisas</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/questionario'>Questionarios</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/pergunta'>Perguntas</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/usuario'>Usuários</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='/gestor'>Gestores</Link></Button>
              <Button asChild variant='ghost'><Link className="hover:text-primary-foreground" href='#'>Clientes</Link></Button>
            </ul>
          </nav>
        </div>
        <div className="container flex flex-col mx-auto py-10 gap-4 overflow-y-auto">
          {children}
        </div>
      </div>
      <Toaster />
    </div>
  )
}