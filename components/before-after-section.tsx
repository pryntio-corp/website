import { X, Check } from "lucide-react"

const before = [
  "Pedidos perdidos em conversas de WhatsApp",
  "Arquivos enviados por link ou pen drive",
  "Produção confusa sem visibilidade de etapas",
  "Comunicação manual e retrabalho constante",
  "Financeiro sem rastreamento de pagamentos",
  "Cliente sem acesso ao status do pedido",
]

const after = [
  "Pedidos centralizados com histórico completo",
  "Arquivos organizados por pedido e cliente",
  "Fluxo de produção claro e rastreável",
  "Comunicação estruturada dentro da plataforma",
  "Controle financeiro integrado ao pedido",
  "Cliente acompanha o status em tempo real",
]

export function BeforeAfterSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Transformação</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            Como sua operação muda com o Pryntio
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Before */}
          <div className="rounded-2xl border border-danger-border bg-danger-bg p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-danger-border/50 flex items-center justify-center">
                <X className="w-4 h-4 text-danger-text" />
              </div>
              <h3 className="text-lg font-bold text-danger-text">Sem o Pryntio</h3>
            </div>
            <ul className="flex flex-col gap-3">
              {before.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-danger-text/70 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-danger-text/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-success-border bg-success-bg p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-success-border/50 flex items-center justify-center">
                <Check className="w-4 h-4 text-success-text" />
              </div>
              <h3 className="text-lg font-bold text-success-text">Com o Pryntio</h3>
            </div>
            <ul className="flex flex-col gap-3">
              {after.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-success-text/70 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-success-text/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
