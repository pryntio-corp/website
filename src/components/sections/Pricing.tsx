import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Básico",
    price: "R$99",
    description: "Ideal para pequenas gráficas iniciando sua jornada digital.",
    features: [
      "Gerenciamento de até 500 clientes",
      "5 usuários simultâneos",
      "Automação básica de fluxo de trabalho",
      "Relatórios mensais",
      "Suporte por email",
    ],
  },
  {
    name: "Profissional",
    price: "R$299",
    description: "Perfeito para gráficas em crescimento com necessidades avançadas.",
    features: [
      "Gerenciamento ilimitado de clientes",
      "20 usuários simultâneos",
      "Automação avançada de fluxo de trabalho",
      "Relatórios em tempo real",
      "Integração com sistemas ERP",
      "Suporte prioritário 24/7",
    ],
  },
  {
    name: "Empresarial",
    price: "Personalizado",
    description: "Soluções sob medida para grandes empresas gráficas.",
    features: [
      "Número ilimitado de usuários",
      "Automação total de processos",
      "Análises preditivas com IA",
      "Integrações personalizadas",
      "Gerente de conta dedicado",
      "Treinamento e suporte VIP",
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="container py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-bold text-3xl leading-tight sm:text-4xl md:text-5xl animate-fade-up">
          Escolha o Plano Ideal para o Seu Negócio
        </h2>
        <p className="mt-4 text-muted-foreground sm:text-lg animate-fade-up">
          Oferecemos soluções flexíveis que crescem com a sua empresa. Comece com o plano que melhor atende às suas
          necessidades atuais.
        </p>
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className="flex flex-col rounded-lg border bg-card p-8 shadow-sm animate-fade-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-2 text-muted-foreground">{plan.description}</p>
            <div className="my-4 text-4xl font-bold">{plan.price}</div>
            <p className="text-sm text-muted-foreground">
              {plan.name !== "Empresarial" ? "por mês" : "Entre em contato"}
            </p>
            <ul className="mt-6 space-y-3 flex-grow">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center">
                  <Check className="mr-2 h-4 w-4 text-primary" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <Button className="mt-8" variant={index === 1 ? "default" : "outline"}>
              {plan.name === "Empresarial" ? "Fale Conosco" : "Comece Agora"}
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}
