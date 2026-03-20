import { MessageCircle, FolderOpen, AlertTriangle, DollarSign, Shuffle, Clock } from "lucide-react"
import { useTranslations } from "next-intl"

export function ProblemSection() {
  const t = useTranslations("Problem")

  const problems = [
    {
      icon: MessageCircle,
      title: t("items.0.title"),
      description: t("items.0.description"),
    },
    {
      icon: FolderOpen,
      title: t("items.1.title"),
      description: t("items.1.description"),
    },
    {
      icon: Shuffle,
      title: t("items.2.title"),
      description: t("items.2.description"),
    },
    {
      icon: DollarSign,
      title: t("items.3.title"),
      description: t("items.3.description"),
    },
    {
      icon: AlertTriangle,
      title: t("items.4.title"),
      description: t("items.4.description"),
    },
    {
      icon: Clock,
      title: t("items.5.title"),
      description: t("items.5.description"),
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-surface" id="problemas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-primary/80 uppercase tracking-widest mb-3">{t("badge")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            {t("title")}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            {t("description")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map(({ icon: Icon, title, description }, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 hover:bg-accent hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
