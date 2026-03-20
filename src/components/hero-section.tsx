'use client'

import { DashboardMockup } from "@/components/dashboard-mockup"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/routing"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { useTranslations } from "next-intl"

export function HeroSection() {
  const t = useTranslations("Hero")

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 w-fit">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-sm font-medium text-primary">
                {t("badge")}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-balance text-foreground">
              {t.rich("title", {
                highlight: (chunks) => <span className="text-primary">{chunks}</span>
              })}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              {t("description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 gap-2"
                asChild
              >
                <Link href="/precos">
                  {t("ctaPrimary")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-semibold px-6 border-border text-foreground hover:bg-accent"
                asChild
              >
                <Link href="/#como-funciona">{t("ctaSecondary")}</Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              {["feature1", "feature2", "feature3"].map((_, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  {t(`features.${index}`)}
                </span>
              ))}
            </div>
          </div>

          {/* Right — product mockup */}
          <div className="relative lg:pl-4">
            <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10" />
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
