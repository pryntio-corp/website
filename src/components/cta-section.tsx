import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-primary/5 border border-primary/15 rounded-3xl px-8 py-14 md:px-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Lista de espera aberta</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance mb-4">
            Seja um dos primeiros a usar o Pryntio.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg mx-auto">
            A plataforma está em fase de lançamento. Entre na lista de espera e garanta acesso antecipado com condições exclusivas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 gap-2"
              asChild
            >
              <Link href="/precos">
                Entrar na Lista de Espera
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold px-8 border-border text-foreground hover:bg-accent"
              asChild
            >
              <Link href="/contato">Falar com a Equipe</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Gratuito para entrar na lista. Sem compromisso.
          </p>
        </div>
      </div>
    </section>
  )
}
