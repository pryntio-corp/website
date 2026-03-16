import { MessageCircle, FolderOpen, AlertTriangle, DollarSign, Shuffle, Clock } from "lucide-react"

const problems = [
  {
    icon: MessageCircle,
    title: "Pedidos pelo WhatsApp",
    description: "Pedidos chegam por mensagem, Instagram e e-mail sem nenhuma estrutura ou rastreamento.",
  },
  {
    icon: FolderOpen,
    title: "Arquivos perdidos",
    description: "Arte enviada por link, WeTransfer ou pen drive sem organização por pedido ou cliente.",
  },
  {
    icon: Shuffle,
    title: "Produção confusa",
    description: "Sem clareza sobre quais pedidos estão em que etapa, causando retrabalho e atrasos.",
  },
  {
    icon: DollarSign,
    title: "Financeiro no escuro",
    description: "Valores, pagamentos e inadimplência controlados em planilhas ou de cabeça.",
  },
  {
    icon: AlertTriangle,
    title: "Informação dispersa",
    description: "Dados do cliente espalhados entre anotações, cadernos, e-mails e grupos de mensagem.",
  },
  {
    icon: Clock,
    title: "Prazos perdidos",
    description: "Sem visão de prazo por pedido, a gráfica perde entrega e prejudica o relacionamento com o cliente.",
  },
]

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28 bg-surface" id="problemas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest mb-3">O problema</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            O mercado gráfico ainda opera no caos
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            A maioria das gráficas controla tudo na base do improviso. Isso custa tempo, dinheiro e clientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-xl border border-border bg-card p-6 hover:bg-accent hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
