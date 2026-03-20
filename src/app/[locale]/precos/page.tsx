"use client"

import { PageHeader } from "@/components/page-header"
import { PageLayout } from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Check, Clock, Loader2 } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

const beneficios = [
  "Gestão completa de pedidos e produção",
  "Controle de clientes e histórico",
  "Fluxo de aprovação de artes",
  "Painel de status em tempo real",
  "Relatórios e métricas de desempenho",
  "Suporte dedicado via chat e e-mail",
  "Atualizações e novas funcionalidades inclusas",
  "Sem limite de usuários na equipe",
]

export default function PrecosPage() {
  const [loading, setLoading] = useState(false)
  const [enviado, setEnviado] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    }

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setEnviado(true)
        toast.success("Inscrição realizada com sucesso!")
      } else {
        const errorData = await response.json()
        toast.error(errorData.error || "Erro ao entrar na lista.")
      }
    } catch (error) {
      console.error("Erro ao entrar na lista:", error)
      toast.error("Ocorreu um erro ao processar sua inscrição.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageLayout>
      <PageHeader
        label="Preços"
        title="Simples, justo e sem surpresas"
        description="O Pryntio está em fase de lançamento. Seja um dos primeiros a ter acesso e garanta condições especiais de fundador."
      />

      {/* Aviso de lista de espera */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 sm:p-12 flex flex-col items-center text-center gap-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <Clock className="w-7 h-7 text-primary" />
            </div>
            
            {enviado ? (
              <div className="flex flex-col gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Obrigado por se inscrever!
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                  Você está na nossa lista de espera. Entraremos em contato em breve com novidades e condições exclusivas.
                </p>
                <Button variant="outline" onClick={() => setEnviado(false)} className="mt-4 mx-auto">
                  Voltar
                </Button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    Preços a consultar — lista de espera aberta
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                    Estamos finalizando nossos planos e valores. Entre na lista de espera agora e seja o primeiro a saber quando abrirmos o acesso — com condições exclusivas para quem entrar cedo.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-2xl">
                  <div className="grid sm:grid-cols-2 gap-3 w-full">
                    <input
                      name="name"
                      type="text"
                      placeholder="Seu nome"
                      className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                      required
                    />
                    <input
                      name="email"
                      type="email"
                      placeholder="seu@email.com.br"
                      className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                      required
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <input
                      name="phone"
                      type="tel"
                      placeholder="WhatsApp: (99) 99999-9999"
                      className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm font-sans"
                      required
                    />
                    <Button 
                      type="submit" 
                      disabled={loading}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-3 rounded-xl shrink-0"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processando...
                        </>
                      ) : (
                        "Entrar na lista"
                      )}
                    </Button>
                  </div>
                </form>

                <p className="text-xs text-muted-foreground">
                  Sem spam. Você receberá apenas atualizações sobre o lançamento.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* O que estará incluído */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 flex flex-col gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              O que estará incluído
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              Tudo que sua gráfica precisa para operar com mais controle e eficiência.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {beneficios.map((beneficio) => (
              <div key={beneficio} className="flex items-start gap-3 bg-background rounded-xl border border-border p-4">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{beneficio}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ simples */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-foreground tracking-tight text-center">
            Perguntas frequentes
          </h2>
          {[
            {
              q: "Quando o Pryntio será lançado?",
              a: "Estamos em fase final de desenvolvimento. As primeiras gráficas terão acesso em breve. Entre na lista de espera para ser avisado.",
            },
            {
              q: "Haverá período gratuito para experimentar?",
              a: "Sim. Planejamos oferecer um período de teste para que você conheça a plataforma antes de qualquer compromisso.",
            },
            {
              q: "O Pryntio funciona para gráficas de qualquer tamanho?",
              a: "Sim. A plataforma foi pensada tanto para gráficas pequenas quanto para operações maiores com múltiplas equipes.",
            },
            {
              q: "Preciso instalar algum software?",
              a: "Não. O Pryntio é 100% web. Funciona em qualquer navegador, sem instalação.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-border rounded-xl p-6 flex flex-col gap-2">
              <h3 className="font-semibold text-foreground text-base">{q}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
