import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Contact() {
  return (
    <section id="contact" className="container py-24 md:py-32">
      <div className="mx-auto max-w-[58rem]">
        <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl text-center mb-16 animate-fade-up">
          Estamos aqui para você!
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="animate-fade-up">
            <h3 className="text-2xl font-semibold mb-4">Entre em contato</h3>
            <p className="text-muted-foreground mb-4">
              Preencha o formulário para obter suporte imediato.
            </p>
            {/* <p className="text-muted-foreground mb-4">
              Preencha o formulário ou use nosso chatbot inteligente disponível 24/7 para obter suporte imediato.
            </p> */}
            <form className="space-y-4">
              <Input placeholder="Nome" />
              <Input type="email" placeholder="Email" />
              <Textarea className="min-h-[100px]" placeholder="Mensagem" />
              <Button type="submit">Enviar mensagem</Button>
            </form>
          </div>
          {/* <div className="bg-secondary p-8 rounded-lg animate-fade-up" style={{ animationDelay: "100ms" }}>
            <h3 className="text-2xl font-semibold mb-4">Suporte 24/7</h3>
            <p className="text-muted-foreground mb-4">
              Nosso chatbot inteligente está sempre disponível para ajudar com suas dúvidas.
            </p>
            <div className="bg-background p-4 rounded-lg h-64 flex items-center justify-center">
              [Componente do Chatbot]
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}
