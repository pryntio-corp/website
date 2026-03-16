import { Printer, Megaphone, Shirt, Package } from "lucide-react"

const audiences = [
  {
    icon: Printer,
    title: "Gráficas",
    description: "Impressão offset, digital, grande formato, acabamentos e produção gráfica completa.",
  },
  {
    icon: Megaphone,
    title: "Comunicação Visual",
    description: "Fachadas, banners, totens, adesivos, sinalização e materiais de ponto de venda.",
  },
  {
    icon: Package,
    title: "Impressão Personalizada",
    description: "Brindes, embalagens personalizadas, rótulos, etiquetas e produtos sob demanda.",
  },
  {
    icon: Shirt,
    title: "Merch e Promocionais",
    description: "Camisetas, canecas, squeezes, uniformes e artigos promocionais com identidade visual.",
  },
]

export function AudienceSection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Público-alvo</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Feito para empresas que produzem sob demanda
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Se você recebe pedidos, produz e entrega — o Pryntio é para o seu negócio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {audiences.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group text-center flex flex-col items-center gap-4 p-7 rounded-xl bg-background border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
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
