import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="container flex min-h-[calc(100vh-3.5rem)] max-w-screen-2xl flex-col items-center justify-center space-y-8 py-24 text-center md:py-32">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-up">
          Revolucione sua Gestão Gráfica com
          <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> Pryntio</span>
        </h1>
        <p className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 animate-fade-up">
          Descubra o aplicativo que integra CRM, automação e análises inteligentes para transformar todos os aspectos do
          seu negócio.
        </p>
      </div>
      <div className="flex gap-4 animate-fade-up">
        <Button size="lg">
          Experimente Grátis
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <Button variant="outline" size="lg">
          Fale conosco
        </Button>
      </div>
      <div className="mt-8 w-full max-w-4xl animate-fade-in">
        <video className="w-full rounded-lg shadow-xl" autoPlay loop muted playsInline>
          <source src="/pryntio-demo.mp4" type="video/mp4" />
          Seu navegador não suporta o elemento de vídeo.
        </video>
      </div>
    </section>
  )
}
