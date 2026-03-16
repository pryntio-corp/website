import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"

const secoes = [
  {
    titulo: "1. Quem somos",
    conteudo: `O Pryntio é uma plataforma de gestão operacional para gráficas e empresas de comunicação visual, desenvolvida e operada pela Pryntio Tecnologia Ltda., com sede no Brasil.\n\nSomos responsáveis pelo tratamento dos dados pessoais dos usuários da plataforma, atuando como controlador nos termos da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).`,
  },
  {
    titulo: "2. Dados que coletamos",
    conteudo: `Coletamos apenas os dados necessários para operar e melhorar a plataforma:\n\n• Dados de cadastro: nome, e-mail, telefone, nome da empresa;\n• Dados de uso: pedidos criados, ações realizadas na plataforma, preferências de configuração;\n• Dados técnicos: endereço IP, tipo de navegador, sistema operacional, páginas acessadas;\n• Dados de faturamento: informações de pagamento (processadas por parceiros certificados — não armazenamos dados de cartão);\n• Comunicações: mensagens enviadas ao nosso suporte.`,
  },
  {
    titulo: "3. Como usamos seus dados",
    conteudo: `Utilizamos seus dados para:\n\n• Operar, manter e melhorar a plataforma;\n• Processar pagamentos e gerenciar assinaturas;\n• Enviar comunicações sobre atualizações, novas funcionalidades e informações relevantes;\n• Responder a solicitações de suporte;\n• Cumprir obrigações legais e regulatórias;\n• Prevenir fraudes e garantir a segurança da plataforma.`,
  },
  {
    titulo: "4. Base legal para o tratamento",
    conteudo: `O tratamento dos seus dados é realizado com base nas seguintes bases legais previstas na LGPD:\n\n• Execução de contrato: para prestar os serviços contratados;\n• Legítimo interesse: para melhorar a plataforma e prevenir fraudes;\n• Consentimento: para comunicações de marketing (você pode revogar a qualquer momento);\n• Cumprimento de obrigação legal: quando exigido por lei.`,
  },
  {
    titulo: "5. Compartilhamento de dados",
    conteudo: `Não vendemos seus dados pessoais. Podemos compartilhá-los com:\n\n• Parceiros de infraestrutura (hospedagem, banco de dados, CDN) que processam dados em nosso nome;\n• Processadores de pagamento certificados;\n• Ferramentas de análise e monitoramento de erros, com dados anonimizados sempre que possível;\n• Autoridades competentes, quando exigido por lei.\n\nTodos os nossos parceiros estão sujeitos a obrigações contratuais de proteção de dados compatíveis com a LGPD.`,
  },
  {
    titulo: "6. Retenção de dados",
    conteudo: `Mantemos seus dados pelo tempo necessário para prestar os serviços e cumprir obrigações legais:\n\n• Dados de conta ativa: enquanto a conta estiver ativa;\n• Após cancelamento: até 90 dias para recuperação, depois excluídos;\n• Dados fiscais e de faturamento: conforme prazo legal exigido (geralmente 5 anos);\n• Logs de segurança: até 12 meses.`,
  },
  {
    titulo: "7. Seus direitos (LGPD)",
    conteudo: `Como titular de dados, você tem direito a:\n\n• Confirmar a existência do tratamento dos seus dados;\n• Acessar seus dados pessoais;\n• Corrigir dados incompletos, inexatos ou desatualizados;\n• Solicitar a anonimização, bloqueio ou eliminação dos dados;\n• Portabilidade dos dados a outro fornecedor;\n• Revogar o consentimento a qualquer momento;\n• Apresentar reclamação à ANPD.\n\nPara exercer seus direitos, entre em contato pelo e-mail privacidade@pryntio.com.br.`,
  },
  {
    titulo: "8. Segurança",
    conteudo: `Adotamos medidas técnicas e organizacionais para proteger seus dados:\n\n• Criptografia em trânsito (TLS/HTTPS) e em repouso;\n• Controles de acesso baseados em função (RBAC);\n• Backups automáticos e recuperação de desastres;\n• Monitoramento contínuo de segurança;\n• Testes periódicos de vulnerabilidade.\n\nEm caso de incidente de segurança que afete seus dados, notificaremos os usuários afetados e a ANPD nos prazos exigidos pela LGPD.`,
  },
  {
    titulo: "9. Cookies",
    conteudo: `Utilizamos cookies essenciais para o funcionamento da plataforma (autenticação, sessão) e cookies analíticos para entender como a plataforma é usada. Você pode gerenciar os cookies não essenciais pelas configurações do seu navegador.`,
  },
  {
    titulo: "10. Alterações nesta política",
    conteudo: `Podemos atualizar esta Política de Privacidade. Notificaremos os usuários ativos por e-mail sobre mudanças significativas. A data da última atualização está sempre indicada no topo desta página.`,
  },
]

export default function PrivacidadePage() {
  return (
    <PageLayout>
      <PageHeader
        label="Legal"
        title="Política de Privacidade"
        description="Última atualização: março de 2026. Sua privacidade é levada a sério. Saiba como tratamos seus dados."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">

          {/* Resumo */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
            <p className="text-sm font-semibold text-primary mb-1">Resumo em linguagem simples</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Coletamos apenas os dados necessários para operar a plataforma. Não vendemos seus dados. Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento. Estamos em conformidade com a LGPD.
            </p>
          </div>

          {/* Seções */}
          <div className="flex flex-col gap-10">
            {secoes.map(({ titulo, conteudo }) => (
              <div key={titulo} className="flex flex-col gap-3 border-b border-border pb-10 last:border-0 last:pb-0">
                <h2 className="text-lg font-bold text-foreground tracking-tight">{titulo}</h2>
                <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {conteudo}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Encarregado de Proteção de Dados (DPO)</p>
            <p className="text-sm text-muted-foreground">
              Para solicitações sobre seus dados ou dúvidas sobre esta política, entre em contato:{" "}
              <a href="mailto:privacidade@pryntio.com.br" className="text-primary hover:underline">
                privacidade@pryntio.com.br
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              Consulte também nossos{" "}
              <Link href="/termos" className="text-primary hover:underline">
                Termos de Uso
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
