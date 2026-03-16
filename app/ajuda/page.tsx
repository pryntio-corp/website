import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"
import { ChevronRight, BookOpen, Settings, Users, FileCheck, BarChart2, MessageCircle } from "lucide-react"

const categorias = [
  {
    icon: BookOpen,
    titulo: "Primeiros passos",
    descricao: "Configure sua conta e comece a usar o Pryntio",
    artigos: [
      "Como criar sua conta",
      "Configurando sua gráfica",
      "Adicionando membros da equipe",
      "Importando seus clientes",
    ],
  },
  {
    icon: FileCheck,
    titulo: "Pedidos e produção",
    descricao: "Gerencie pedidos do início ao fim",
    artigos: [
      "Criando um novo pedido",
      "Etapas do fluxo de produção",
      "Atribuindo responsáveis",
      "Finalizando e entregando pedidos",
    ],
  },
  {
    icon: Users,
    titulo: "Clientes",
    descricao: "Organize seu relacionamento com clientes",
    artigos: [
      "Cadastrando um cliente",
      "Histórico de pedidos do cliente",
      "Comunicação e notificações",
      "Arquivando clientes inativos",
    ],
  },
  {
    icon: Settings,
    titulo: "Configurações",
    descricao: "Personalize a plataforma para a sua operação",
    artigos: [
      "Configurações gerais da conta",
      "Tipos de produto e categorias",
      "Notificações e alertas",
      "Integrações disponíveis",
    ],
  },
  {
    icon: BarChart2,
    titulo: "Relatórios",
    descricao: "Acompanhe métricas e desempenho",
    artigos: [
      "Visão geral do painel",
      "Relatório de pedidos",
      "Tempo médio de produção",
      "Exportando dados",
    ],
  },
  {
    icon: MessageCircle,
    titulo: "Suporte",
    descricao: "Fale com a nossa equipe quando precisar",
    artigos: [
      "Como abrir um chamado",
      "Tempo de resposta",
      "Planos e faturamento",
      "Cancelamento de conta",
    ],
  },
]

const perguntasFrequentes = [
  {
    pergunta: "O Pryntio funciona no celular?",
    resposta:
      "Sim. A plataforma é responsiva e funciona bem em dispositivos móveis. Um aplicativo nativo está no nosso roadmap.",
  },
  {
    pergunta: "Preciso treinar minha equipe para usar?",
    resposta:
      "O Pryntio foi projetado para ser simples e intuitivo. A maioria das equipes começa a usar sem treinamento formal, mas oferecemos materiais de onboarding e suporte dedicado.",
  },
  {
    pergunta: "Meus dados estão seguros?",
    resposta:
      "Sim. Utilizamos criptografia em trânsito e em repouso, backups automáticos e infraestrutura em nuvem com alta disponibilidade.",
  },
  {
    pergunta: "Posso migrar meus dados de outro sistema?",
    resposta:
      "Nossa equipe pode auxiliar na importação de dados de planilhas e outros sistemas. Entre em contato para avaliarmos o seu caso.",
  },
]

export default function AjudaPage() {
  return (
    <PageLayout>
      <PageHeader
        label="Central de Ajuda"
        title="Como podemos ajudar?"
        description="Encontre respostas, guias e tutoriais para usar o Pryntio com mais eficiência."
      />

      {/* Busca */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-surface border-b border-border">
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <input
              type="search"
              placeholder="Buscar por tópico, funcionalidade..."
              className="w-full px-5 py-4 pl-5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans shadow-sm"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-foreground tracking-tight mb-8">Navegar por categoria</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categorias.map(({ icon: Icon, titulo, descricao, artigos }) => (
              <div key={titulo} className="bg-background border border-border rounded-2xl p-6 flex flex-col gap-5 hover:border-primary/40 hover:shadow-sm transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm">{titulo}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{descricao}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {artigos.map((artigo) => (
                    <li key={artigo}>
                      <Link
                        href="#"
                        className="flex items-center justify-between gap-2 text-sm text-muted-foreground hover:text-primary transition-colors py-1 group"
                      >
                        <span>{artigo}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground tracking-tight mb-8 text-center">
            Perguntas frequentes
          </h2>
          <div className="flex flex-col gap-4">
            {perguntasFrequentes.map(({ pergunta, resposta }) => (
              <div key={pergunta} className="bg-background border border-border rounded-xl p-6 flex flex-col gap-2">
                <h3 className="font-semibold text-foreground text-base">{pergunta}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{resposta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA contato */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center flex flex-col gap-4">
          <h2 className="text-xl font-bold text-foreground tracking-tight">Não encontrou o que precisava?</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Nossa equipe está pronta para ajudar. Envie sua dúvida e responderemos em até 1 dia útil.
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors mx-auto"
          >
            Falar com o suporte
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
