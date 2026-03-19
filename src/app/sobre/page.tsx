import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"
import { ArrowRight, Target, Heart, Lightbulb } from "lucide-react"

const valores = [
  {
    icon: Target,
    titulo: "Foco no problema real",
    descricao:
      "Não construímos tecnologia pela tecnologia. Cada funcionalidade do Pryntio resolve uma dor real que gráficas enfrentam no dia a dia.",
  },
  {
    icon: Heart,
    titulo: "Proximidade com o cliente",
    descricao:
      "Conversamos com dezenas de donos e gestores de gráficas antes de escrever uma linha de código. Esse hábito não vai parar.",
  },
  {
    icon: Lightbulb,
    titulo: "Simplicidade acima de tudo",
    descricao:
      "Um sistema bom é aquele que a equipe realmente usa. Priorizamos clareza e facilidade de uso em cada decisão de produto.",
  },
]

const numeros = [
  { valor: "40+", label: "Gráficas entrevistadas" },
  { valor: "2024", label: "Ano de fundação" },
  { valor: "100%", label: "Foco no mercado gráfico" },
]

export default function SobrePage() {
  return (
    <PageLayout>
      <PageHeader
        label="Sobre nós"
        title="Construído por quem entende o mercado gráfico"
        description="O Pryntio nasceu da frustração de ver gráficas eficientes presas em processos manuais, planilhas e grupos de WhatsApp."
      />

      {/* Origem */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 text-muted-foreground leading-relaxed text-base">
          <p>
            Conversando com donos e gestores de gráficas pelo Brasil, percebemos um padrão: profissionais talentosos, com equipes dedicadas e clientes satisfeitos, perdendo tempo e dinheiro em processos que poderiam — e deveriam — ser mais simples.
          </p>
          <p>
            Pedidos anotados no caderno. Aprovações de arte por e-mail. Status de produção que só o responsável sabe. Clientes ligando para saber onde está o pedido. Esse é o dia a dia de boa parte das gráficas brasileiras — não por falta de competência, mas por falta de uma ferramenta feita para elas.
          </p>
          <p>
            O Pryntio é a resposta para esse problema. Uma plataforma operacional especializada, construída do zero para o mercado gráfico e de comunicação visual. Não é um ERP genérico adaptado. Não é uma planilha melhorada. É uma ferramenta pensada para a realidade de quem imprime.
          </p>
        </div>
      </section>

      {/* Números */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-surface border-y border-border">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {numeros.map(({ valor, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-4xl sm:text-5xl font-bold text-primary tracking-tight">{valor}</span>
                <span className="text-sm text-muted-foreground font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 flex flex-col gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              O que nos guia
            </h2>
            <p className="text-muted-foreground">Os princípios que definem como construímos o Pryntio.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {valores.map(({ icon: Icon, titulo, descricao }) => (
              <div key={titulo} className="flex flex-col gap-4 bg-background border border-border rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-foreground text-base tracking-tight">{titulo}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visão de futuro */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight text-balance">
            Nossa visão
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base">
            Acreditamos que gráficas e empresas de comunicação visual merecem uma plataforma à altura do trabalho que realizam. Nossa missão é ser a infraestrutura operacional do mercado gráfico brasileiro — dando às equipes mais tempo para criar e menos tempo para administrar o caos.
          </p>
          <Link
            href="/precos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all mx-auto"
          >
            Entrar na lista de espera <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
