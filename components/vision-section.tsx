export function VisionSection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest mb-4">Nossa visão</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance mb-6">
          Uma plataforma feita para o mercado gráfico.
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto mb-8">
          O Pryntio nasce com o objetivo de se tornar a infraestrutura digital das empresas do mercado de impressão. Nossa missão é ajudar gráficas a organizarem operações, produção e relacionamento com clientes, para que possam crescer com clareza e previsibilidade.
        </p>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
          Não somos um ERP genérico adaptado para gráficas. Somos uma plataforma construída desde o início para o fluxo real do mercado de impressão e comunicação visual.
        </p>

        <div className="grid grid-cols-3 gap-6 mt-14 max-w-xl mx-auto">
          {[
            { value: "100%", label: "Foco no mercado gráfico" },
            { value: "0", label: "Configurações desnecessárias" },
            { value: "1", label: "Plataforma para tudo" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-black text-foreground">{value}</span>
              <span className="text-xs text-muted-foreground text-center leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
