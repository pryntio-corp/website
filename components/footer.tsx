import Link from "next/link"
import { Printer } from "lucide-react"

const footerLinks = {
  Produto: [
    { label: "Plataforma", href: "/#plataforma" },
    { label: "Como Funciona", href: "/#como-funciona" },
    { label: "Para Gráficas", href: "/#para-graficas" },
    { label: "Preços", href: "/precos" },
  ],
  Empresa: [
    { label: "Sobre nós", href: "/sobre" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "/contato" },
  ],
  Recursos: [
    { label: "Central de Ajuda", href: "/ajuda" },
    { label: "Lista de espera", href: "/precos" },
  ],
  Legal: [
    { label: "Termos de Uso", href: "/termos" },
    { label: "Privacidade", href: "/privacidade" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Printer className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">pryntio</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
              A plataforma operacional especializada para o mercado gráfico.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-foreground/60 uppercase tracking-widest">{group}</p>
              <ul className="flex flex-col gap-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Pryntio. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Feito para gráficas e empresas de comunicação visual.
          </p>
        </div>
      </div>
    </footer>
  )
}
