'use client'

import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "next/navigation"
import { ReactNode } from "react"

type UsuarioLayoutProps = {
  children: ReactNode
}

export default function QuestionarioLayout({children}: UsuarioLayoutProps) {
  const path = usePathname()
  const router = useRouter()

  return(
    <>
    <div className="flex justify-between items-center">
      <h2 className="scroll-m-20 text-xl font-extrabold tracking-tight lg:text-2xl">{path.split('/')[1].toUpperCase()}</h2>
      <div>
        {
          (path === '/questionario/cadastro' || path === '/questionario/editar') ? (
            <Button onClick={() => router.back()} variant="outline">Voltar</Button>
          ): (
            <Button onClick={() => router.push('/questionario/cadastro')} variant="outline">Cadastrar</Button>
          )
        }
      </div>
    </div>
    <div>
      {children}
    </div>
    </>
  )
}