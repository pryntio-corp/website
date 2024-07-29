'use client'

import { Button } from "@/components/ui/button"
import PerguntaContext from "@/context/perguntas-context"
import { usePathname, useRouter } from "next/navigation"
import { ReactNode } from "react"

type PerguntaLayoutProps = {
  children: ReactNode
}

export default function PerguntaLayout({ children }: PerguntaLayoutProps) {
  const path = usePathname()
  const router = useRouter()

  return(
    <PerguntaContext>
      <div className="flex justify-between items-center">
        <h2 className="scroll-m-20 text-xl font-extrabold tracking-tight lg:text-2xl">{path.split('/')[1].toUpperCase()}</h2>
        <div>
          {
            (path === '/pergunta/cadastro' || path === '/pergunta/editar') ? (
              <Button onClick={() => router.back()} variant="outline">Voltar</Button>
            ): (
              <Button onClick={() => router.push('/pergunta/cadastro')} variant="outline">Cadastrar</Button>
            )
          }
        </div>
      </div>
      <div>
        {children}
      </div>
    </PerguntaContext>
  )
}