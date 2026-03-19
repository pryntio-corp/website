import { Store, BookOpen, ClipboardList, Upload, Factory, Users } from "lucide-react"

const features = [
  {
    icon: Store,
    title: "Hub de Loja Pública",
    description: "Publique seu catálogo e receba pedidos pelo link da sua gráfica, sem precisar de site próprio.",
  },
  {
    icon: BookOpen,
    title: "Catálogo de Produtos",
    description: "Cadastre todos os produtos que você produz com especificações, preços e opções de personalização.",
  },
  {
    icon: ClipboardList,
    title: "Gestão de Pedidos",
    description: "Todos os pedidos organizados em um painel com histórico, status e comunicação centralizada.",
  },
  {
    icon: Upload,
    title: "Upload de Arquivos",
    description: "Cada pedido tem seu espaço de arquivos. O cliente envia a arte diretamente, sem perder nada.",
  },
  {
    icon: Factory,
    title: "Rastreamento de Produção",
    description: "Mova pedidos entre etapas de produção e tenha visibilidade completa do que está sendo feito.",
  },
  {
    icon: Users,
    title: "Base de Clientes",
    description: "Histórico completo de cada cliente: pedidos anteriores, arquivos, preferências e comunicação.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-surface" id="para-graficas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Plataforma</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Tudo que sua gráfica precisa para operar com excelência
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Cada funcionalidade foi desenhada pensando no dia a dia do mercado de impressão.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col gap-4 p-6 rounded-xl bg-background border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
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
