import { UserPlus, Package, ShoppingCart, BarChart2 } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Crie a conta da sua gráfica",
    description: "Configure seu perfil em minutos. Sem cartão de crédito, sem burocracia.",
  },
  {
    icon: Package,
    step: "02",
    title: "Adicione seus produtos ao catálogo",
    description: "Cadastre banners, cartões, apostilas, brindes e qualquer produto que você produza.",
  },
  {
    icon: ShoppingCart,
    step: "03",
    title: "Receba pedidos estruturados",
    description: "Cada pedido chega com cliente, produto, arquivos e prazo — sem precisar perguntar nada no WhatsApp.",
  },
  {
    icon: BarChart2,
    step: "04",
    title: "Acompanhe a produção em tempo real",
    description: "Veja o status de cada pedido em cada etapa. Produza com clareza e entregue com profissionalismo.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-background" id="como-funciona">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Como funciona</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Comece a organizar sua gráfica em minutos
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Pryntio foi desenhado para ser simples de adotar e poderoso no dia a dia.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, description }) => (
            <div
              key={step}
              className="relative flex flex-col gap-4 p-6 rounded-xl border border-border bg-background hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-3xl font-black text-muted/40 leading-none select-none">{step}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
