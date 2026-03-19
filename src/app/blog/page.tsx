import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"

const artigos = [
  {
    slug: "gestao-de-pedidos-em-graficas",
    categoria: "Gestão",
    titulo: "Por que planilhas travam o crescimento da sua gráfica",
    resumo:
      "Entenda como a dependência de planilhas e WhatsApp cria gargalos invisíveis que custam tempo, dinheiro e clientes para a sua gráfica.",
    leitura: "5 min",
    data: "10 mar. 2026",
  },
  {
    slug: "aprovacao-de-artes-digital",
    categoria: "Produção",
    titulo: "Aprovação de artes: como eliminar o vai e vem de e-mails",
    resumo:
      "Um processo de aprovação desorganizado atrasa pedidos e gera retrabalho. Veja como estruturar um fluxo digital eficiente.",
    leitura: "4 min",
    data: "05 mar. 2026",
  },
  {
    slug: "comunicacao-visual-mercado",
    categoria: "Mercado",
    titulo: "O mercado de comunicação visual no Brasil em 2026",
    resumo:
      "Números, tendências e o que as gráficas de destaque têm em comum. Uma análise do setor para quem quer crescer de forma consistente.",
    leitura: "7 min",
    data: "28 fev. 2026",
  },
  {
    slug: "atendimento-ao-cliente-grafica",
    categoria: "Atendimento",
    titulo: "Como melhorar o atendimento ao cliente sem contratar mais pessoas",
    resumo:
      "Processos claros e visibilidade sobre os pedidos permitem que a sua equipe atenda mais clientes com menos esforço.",
    leitura: "6 min",
    data: "20 fev. 2026",
  },
  {
    slug: "metricas-para-graficas",
    categoria: "Gestão",
    titulo: "5 métricas que toda gráfica deveria acompanhar",
    resumo:
      "Ticket médio, tempo de produção, taxa de retrabalho... saiba quais indicadores realmente importam e como mensurá-los.",
    leitura: "5 min",
    data: "14 fev. 2026",
  },
  {
    slug: "digitalizacao-de-graficas",
    categoria: "Tecnologia",
    titulo: "Digitalizar sua gráfica não é sobre tecnologia — é sobre processo",
    resumo:
      "A ferramenta certa não resolve um processo ruim. Entenda por onde começar antes de investir em qualquer sistema.",
    leitura: "8 min",
    data: "03 fev. 2026",
  },
]

const categorias = ["Todos", "Gestão", "Produção", "Mercado", "Atendimento", "Tecnologia"]

export default function BlogPage() {
  return (
    <PageLayout>
      <PageHeader
        label="Blog"
        title="Insights para gráficas e comunicação visual"
        description="Conteúdo prático sobre gestão, produção e crescimento para quem opera no mercado gráfico."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">

          {/* Filtros de categoria */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categorias.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  cat === "Todos"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Artigo destaque */}
          <div className="mb-10">
            <Link
              href="/precos"
              className="group block bg-surface border border-border rounded-2xl p-8 sm:p-12 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col gap-4 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/20 rounded-full px-3 py-1 w-fit">
                  {artigos[0].categoria}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight text-balance group-hover:text-primary transition-colors">
                  {artigos[0].titulo}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">{artigos[0].resumo}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" /> {artigos[0].leitura} de leitura
                  </span>
                  <span className="text-xs text-muted-foreground/60">{artigos[0].data}</span>
                </div>
                <span className="flex items-center gap-1 text-sm font-semibold text-primary mt-2 group-hover:gap-2 transition-all">
                  Ler artigo <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>

          {/* Grade de artigos */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artigos.slice(1).map((artigo) => (
              <Link
                key={artigo.slug}
                href="/precos"
                className="group flex flex-col gap-4 bg-background border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-sm transition-all"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 rounded-full px-3 py-1 w-fit">
                  {artigo.categoria}
                </span>
                <h3 className="text-base font-bold text-foreground leading-snug tracking-tight group-hover:text-primary transition-colors text-balance">
                  {artigo.titulo}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{artigo.resumo}</p>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" /> {artigo.leitura}
                  </span>
                  <span className="text-xs text-muted-foreground">{artigo.data}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
