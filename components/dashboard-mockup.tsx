import { cn } from "@/lib/utils"

const orders = [
  { id: "#1042", client: "Gráfica Central", product: "Banner 2x1m", status: "producao", updated: "agora" },
  { id: "#1041", client: "Studio Visual", product: "Cartão de Visita 1000un", status: "design", updated: "5min" },
  { id: "#1040", client: "Escola Modelo", product: "Apostila 200 cópias", status: "entregue", updated: "hoje" },
  { id: "#1039", client: "Café Dona Amélia", product: "Cardápio plastificado", status: "finalizado", updated: "hoje" },
  { id: "#1038", client: "RM Construtora", product: "Placa de obra 1,5x1m", status: "recebido", updated: "ontem" },
]

const statusMap: Record<string, { label: string; color: string }> = {
  recebido: { label: "Recebido", color: "bg-muted text-muted-foreground" },
  design: { label: "Design", color: "bg-violet-950/60 text-violet-300 border border-violet-700/40" },
  producao: { label: "Produção", color: "bg-amber-950/60 text-amber-300 border border-amber-700/40" },
  finalizado: { label: "Finalizado", color: "bg-emerald-950/60 text-emerald-300 border border-emerald-700/40" },
  entregue: { label: "Entregue", color: "bg-blue-950/60 text-blue-300 border border-blue-700/40" },
}

const stats = [
  { label: "Pedidos ativos", value: "24" },
  { label: "Em produção", value: "9" },
  { label: "Entregas hoje", value: "5" },
]

export function DashboardMockup() {
  return (
    <div className="relative w-full rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/40">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-3 text-xs text-muted-foreground font-medium">Pryntio — Painel de Pedidos</span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-3 text-center">
            <p className="text-xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table header */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-3 px-4 py-2 bg-muted/30 border-b border-border">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Pedido</span>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cliente</span>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:block">Produto</span>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</span>
      </div>

      {/* Orders list */}
      <div className="divide-y divide-border">
        {orders.map((order) => {
          const s = statusMap[order.status]
          return (
            <div
              key={order.id}
              className="grid grid-cols-[auto_1fr_1fr_auto] gap-3 px-4 py-3 items-center hover:bg-muted/20 transition-colors"
            >
              <span className="text-xs font-mono font-semibold text-primary">{order.id}</span>
              <span className="text-sm font-medium text-foreground truncate">{order.client}</span>
              <span className="text-xs text-muted-foreground truncate hidden sm:block">{order.product}</span>
              <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap", s.color)}>
                {s.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Stage pills */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-border bg-muted/20 overflow-x-auto">
        <span className="text-xs text-muted-foreground shrink-0">Etapas:</span>
        {Object.entries(statusMap).map(([key, { label, color }]) => (
          <span key={key} className={cn("text-xs font-medium px-2.5 py-1 rounded-full shrink-0", color)}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
