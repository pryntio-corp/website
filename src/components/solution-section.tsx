import { User, Package, FileImage, Layers, CreditCard } from "lucide-react"
import { ArrowRight } from "lucide-react"

const pillars = [
  { icon: User, label: "Cliente" },
  { icon: Package, label: "Produto" },
  { icon: FileImage, label: "Arquivos" },
  { icon: Layers, label: "Produção" },
  { icon: CreditCard, label: "Pagamento" },
]

const flow = ["Pedido", "Arquivos", "Produção", "Entrega"]

export function SolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-surface" id="plataforma">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left text */}
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest">A solução</p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-balance text-foreground">
              Pryntio organiza o que realmente move sua gráfica:{" "}
              <span className="text-primary">o pedido.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Cada pedido centraliza todas as informações: o cliente, o produto, os arquivos, as etapas de produção e os pagamentos. Tudo em um só lugar, acessível por qualquer dispositivo.
            </p>

            {/* Pillars */}
            <div className="flex flex-wrap gap-3">
              {pillars.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-background border border-border rounded-lg px-4 py-2.5 shadow-sm"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — flow diagram */}
          <div className="bg-background border border-border rounded-2xl p-8 shadow-sm">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-6">
              Fluxo de produção
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {flow.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{i + 1}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground whitespace-nowrap">{step}</span>
                  </div>
                  {i < flow.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-muted-foreground mb-5" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {[
                { label: "Pedido recebido", pct: 100 },
                { label: "Arte aprovada", pct: 75 },
                { label: "Em produção", pct: 50 },
                { label: "Entregue", pct: 25 },
              ].map(({ label, pct }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-28 shrink-0">{label}</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-foreground w-8 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
