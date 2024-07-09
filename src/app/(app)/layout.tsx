'use client'
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { ReactNode } from "react";

export default function AppLayout({children}: Readonly<{children:ReactNode}>) {
  const router = usePathname()

  return (
    <div className="flex flex-col w-full h-screen">
      <header className="flex w-full h-14 sm:h-12 bg-secondary items-center px-4">
        <h1 className="text-white">My App</h1>
      </header>
      <div className="flex w-full h-full">
        <div className="flex flex-col w-[80%] md:max-w-48 h-full bg-neutral-400">
          <span>DeepScore Web</span>
          <nav>
            <ul>
              <li><Link href='/home'>Home</Link></li>
              <li><Link href='/home'>Pesquisas</Link></li>
              <li><Link href='/home'>Questionarios</Link></li>
              <li><Link href='/home'>Perguntas</Link></li>
              <li><Link href='/usuario'>Usuários</Link></li>
              <li><Link href='/gestor'>Gestores</Link></li>
              <li><Link href='/home'>Clientes</Link></li>
            </ul>
          </nav>
        </div>
        <div>
          {router}
        </div>
        {children}
      </div>
    </div>
  )
}