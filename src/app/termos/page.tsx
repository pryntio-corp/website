import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"

const secoes = [
  {
    titulo: "1. Aceitação dos termos",
    conteudo: `Ao acessar ou utilizar a plataforma Pryntio, você concorda com estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar a plataforma.\n\nEstes termos se aplicam a todos os usuários da plataforma, incluindo visitantes, usuários registrados e clientes pagantes.`,
  },
  {
    titulo: "2. Descrição do serviço",
    conteudo: `O Pryntio é uma plataforma de gestão operacional voltada para gráficas e empresas de comunicação visual. O serviço inclui ferramentas para gestão de pedidos, controle de produção, relacionamento com clientes e geração de relatórios.\n\nO Pryntio é fornecido como Software como Serviço (SaaS) e está disponível via navegador web. Nos reservamos o direito de modificar, suspender ou descontinuar qualquer parte do serviço a qualquer momento, com aviso prévio razoável.`,
  },
  {
    titulo: "3. Contas de usuário",
    conteudo: `Para utilizar o Pryntio, é necessário criar uma conta. Você é responsável por manter a confidencialidade das suas credenciais de acesso e por todas as atividades realizadas na sua conta.\n\nVocê deve fornecer informações verdadeiras e atualizadas durante o cadastro. O compartilhamento de credenciais de acesso entre diferentes usuários é proibido — cada membro da sua equipe deve ter seu próprio login.`,
  },
  {
    titulo: "4. Uso aceitável",
    conteudo: `Você concorda em não utilizar o Pryntio para:\n\n• Violar qualquer lei ou regulamento aplicável;\n• Transmitir conteúdo ilegal, difamatório, abusivo ou que viole direitos de terceiros;\n• Tentar acessar sistemas ou dados não autorizados;\n• Realizar engenharia reversa, descompilar ou desmontar a plataforma;\n• Usar o serviço para enviar comunicações não solicitadas (spam);\n• Interfira na integridade ou no desempenho da plataforma.`,
  },
  {
    titulo: "5. Propriedade intelectual",
    conteudo: `Todo o conteúdo, design, código e tecnologia da plataforma Pryntio são de propriedade exclusiva da Pryntio e estão protegidos por leis de direitos autorais e propriedade intelectual.\n\nOs dados inseridos por você na plataforma (pedidos, clientes, informações da sua empresa) permanecem de sua propriedade. Concedemos a você uma licença limitada, não exclusiva e intransferível para utilizar a plataforma.`,
  },
  {
    titulo: "6. Privacidade e dados",
    conteudo: `O tratamento de dados pessoais é regido pela nossa Política de Privacidade, em conformidade com a Lei Geral de Proteção de Dados (LGPD). Ao utilizar o Pryntio, você autoriza o tratamento dos seus dados conforme descrito nessa política.`,
  },
  {
    titulo: "7. Pagamento e cancelamento",
    conteudo: `Os planos e condições de pagamento serão detalhados na página de Preços. Você pode cancelar sua assinatura a qualquer momento. O cancelamento tem efeito ao final do período faturado atual.\n\nNão realizamos reembolsos proporcionais por períodos não utilizados, exceto nos casos previstos em lei.`,
  },
  {
    titulo: "8. Limitação de responsabilidade",
    conteudo: `O Pryntio é fornecido "como está", sem garantias expressas ou implícitas. Não nos responsabilizamos por interrupções temporárias do serviço, perda de dados por falha do usuário ou por danos indiretos decorrentes do uso da plataforma.\n\nNossa responsabilidade total não excederá o valor pago pelo usuário nos 12 meses anteriores ao evento que originou a reclamação.`,
  },
  {
    titulo: "9. Alterações nos termos",
    conteudo: `Podemos atualizar estes Termos de Uso periodicamente. Notificaremos os usuários ativos por e-mail com antecedência mínima de 15 dias antes de alterações significativas entrarem em vigor. O uso contínuo da plataforma após as alterações constitui aceitação dos novos termos.`,
  },
  {
    titulo: "10. Foro e legislação aplicável",
    conteudo: `Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo, SP, para dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.`,
  },
]

export default function TermosPage() {
  return (
    <PageLayout>
      <PageHeader
        label="Legal"
        title="Termos de Uso"
        description="Última atualização: março de 2026. Leia com atenção os termos que regem o uso da plataforma Pryntio."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">

          {/* Resumo */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
            <p className="text-sm font-semibold text-primary mb-1">Resumo em linguagem simples</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ao usar o Pryntio, você concorda com estas regras. Seus dados pertencem a você. Não compartilhe sua senha. Use a plataforma de forma legal e responsável. Podemos atualizar estes termos com aviso prévio.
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

          <div className="mt-12 pt-8 border-t border-border flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              Dúvidas sobre estes termos? Entre em contato pelo e-mail{" "}
              <a href="mailto:legal@pryntio.com.br" className="text-primary hover:underline">
                legal@pryntio.com.br
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
