"use client"

import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Mail, MessageSquare, Clock, Loader2 } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

const canais = [
  {
    icon: Mail,
    titulo: "E-mail",
    descricao: "Para dúvidas gerais e parcerias",
    valor: "contato@pryntio.com.br",
    href: "mailto:contato@pryntio.com.br",
  },
  {
    icon: MessageSquare,
    titulo: "Chat de suporte",
    descricao: "Disponível para usuários da plataforma",
    valor: "Acessar plataforma",
    href: "#",
  },
  {
    icon: Clock,
    titulo: "Horário de atendimento",
    descricao: "Segunda a sexta-feira",
    valor: "09h – 18h (Horário de Brasília)",
    href: null,
  },
]

export default function ContatoPage() {
  const [enviado, setEnviado] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setEnviado(true)
        toast.success("Mensagem enviada com sucesso!")
      } else {
        const errorData = await response.json()
        toast.error(errorData.error || "Erro ao enviar mensagem.")
      }
    } catch (error) {
      console.error("Erro ao enviar contato:", error)
      toast.error("Ocorreu um erro ao enviar sua mensagem.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageLayout>
      <PageHeader
        label="Contato"
        title="Fale com a nossa equipe"
        description="Tem alguma dúvida, sugestão ou quer saber mais sobre o Pryntio? Estamos aqui para ajudar."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">

          {/* Formulário */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-bold text-foreground tracking-tight mb-1">Envie uma mensagem</h2>
              <p className="text-muted-foreground text-sm">Respondemos em até 1 dia útil.</p>
            </div>

            {enviado ? (
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center flex flex-col gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-lg">Mensagem enviada!</h3>
                <p className="text-muted-foreground text-sm">Receberemos seu contato e retornaremos em breve.</p>
                <Button variant="outline" onClick={() => setEnviado(false)} className="mt-4">
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-foreground">Nome</label>
                    <input
                      name="name"
                      type="text"
                      placeholder="Seu nome"
                      required
                      className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-foreground">E-mail</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="seu@email.com.br"
                      required
                      className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Assunto</label>
                  <select
                    name="subject"
                    className="px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                    required
                  >
                    <option value="">Selecione um assunto</option>
                    <option>Quero conhecer a plataforma</option>
                    <option>Entrar na lista de espera</option>
                    <option>Parceria ou integração</option>
                    <option>Imprensa e mídia</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Mensagem</label>
                  <textarea
                    name="message"
                    placeholder="Descreva sua dúvida ou mensagem..."
                    rows={5}
                    required
                    className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-xl py-3"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    "Enviar mensagem"
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Canais de contato */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-foreground tracking-tight mb-1">Outros canais</h2>
              <p className="text-muted-foreground text-sm">Escolha a forma que preferir para falar conosco.</p>
            </div>
            <div className="flex flex-col gap-4">
              {canais.map(({ icon: Icon, titulo, descricao, valor, href }) => (
                <div key={titulo} className="flex items-start gap-4 bg-surface border border-border rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold text-foreground">{titulo}</p>
                    <p className="text-xs text-muted-foreground">{descricao}</p>
                    {href ? (
                      <a href={href} className="text-sm text-primary font-medium hover:underline mt-1">
                        {valor}
                      </a>
                    ) : (
                      <p className="text-sm text-foreground font-medium mt-1">{valor}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 flex flex-col gap-3 mt-2">
              <p className="text-foreground font-semibold text-sm">Quer ser um dos primeiros a usar o Pryntio?</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Entre na lista de espera e garanta acesso antecipado com condições especiais.
              </p>
              <a
                href="/precos"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Entrar na lista de espera
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
