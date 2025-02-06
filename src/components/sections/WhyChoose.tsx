import { BarChart, Shield, UserCheck, Zap } from "lucide-react"

const features = [
  {
    name: "CRM Inteligente",
    description: "Gerenciamento eficiente de contatos e campanhas.",
    icon: UserCheck,
  },
  {
    name: "Automação Total",
    description: "Fluxos de trabalho otimizados que economizam tempo.",
    icon: Zap,
  },
  {
    name: "Monitoramento em Tempo Real",
    description: "Acompanhamento dinâmico de pedidos, produção e estoque.",
    icon: BarChart,
  },
  {
    name: "Segurança Avançada",
    description: "Proteção robusta através de MFA e criptografia.",
    icon: Shield,
  },
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="container space-y-16 py-24 md:py-32">
      <div className="mx-auto max-w-[58rem] text-center">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl animate-fade-up">
          Uma Solução Completa para Empresas Gráficas Modernas
        </h2>
        <p className="mt-4 text-muted-foreground sm:text-lg animate-fade-up">
          O Pryntio otimiza as operações integrando CRM, automação, gerenciamento de produção e estoque, e recursos
          avançados de segurança.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {features.map((feature, index) => (
          <div
            key={feature.name}
            className="relative overflow-hidden rounded-lg border bg-background p-8 animate-fade-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              <feature.icon className="h-8 w-8 text-primary" />
              <h3 className="font-bold">{feature.name}</h3>
            </div>
            <p className="mt-2 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
