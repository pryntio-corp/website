"use client"

import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const features = [
  {
    title: "Gestão de Clientes e Relacionamentos",
    description:
      "Cadastro inteligente, segmentação avançada e histórico integrado de acompanhamento. Nosso CRM permite que você gerencie seus clientes de forma eficiente, personalize suas interações e aumente a satisfação do cliente.",
    image: "/features/crm.jpg",
  },
  {
    title: "Automação e Produtividade",
    description:
      "Fluxos de trabalho automatizados com painéis interativos Kanban e Gantt. Aumente a eficiência da sua equipe, reduza erros e acelere os processos de produção com nossas ferramentas de automação inteligente.",
    image: "/features/automation.jpg",
  },
  {
    title: "Controle de Produção e Estoque",
    description:
      "Monitoramento 360° com atualizações em tempo real, alertas inteligentes e análises preditivas com IA. Mantenha o controle total sobre sua produção, otimize o estoque e preveja demandas futuras com precisão.",
    image: "/features/production.jpg",
  },
  {
    title: "Integração e Personalização",
    description:
      "APIs abertas para ERP, BI e outras soluções, além de experiências interativas de RA para simulações de processos. Adapte o Pryntio às necessidades específicas do seu negócio e integre-o perfeitamente com suas ferramentas existentes.",
    image: "/features/integration.jpg",
  },
]

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <section id="features" className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">Recursos Inovadores</h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Descubra as funcionalidades que tornam o Pryntio a escolha ideal para sua empresa gráfica.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr,1fr]">
        <div className="space-y-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "rounded-lg border p-4 transition-colors hover:bg-muted/50",
                activeFeature === index ? "bg-muted" : "transparent",
              )}
            >
              <button className="flex w-full items-center justify-between" onClick={() => setActiveFeature(index)}>
                <h3 className="text-lg font-semibold text-left">{feature.title}</h3>
                <ChevronDown
                  className={cn("h-5 w-5 transition-transform", activeFeature === index ? "rotate-180" : "")}
                />
              </button>
              {activeFeature === index && <p className="mt-2 text-muted-foreground">{feature.description}</p>}
            </div>
          ))}
        </div>
        <div className="relative aspect-square overflow-hidden rounded-lg md:aspect-auto md:h-[450px]">
          <Image
            src={features[activeFeature].image || "/placeholder.svg"}
            alt={features[activeFeature].title}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
