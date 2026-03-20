import Image from "next/image"
import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations("Footer")

  const footerGroups = [
    {
      title: t("groups.Product"),
      links: [
        { label: t("links.platform"), href: "/#plataforma" },
        { label: t("links.howItWorks"), href: "/#como-funciona" },
        { label: t("links.forPrintShops"), href: "/#para-graficas" },
        { label: t("links.pricing"), href: "/precos" },
      ],
    },
    {
      title: t("groups.Company"),
      links: [
        { label: t("links.about"), href: "/sobre" },
        { label: t("links.blog"), href: "/blog" },
        { label: t("links.contact"), href: "/contato" },
      ],
    },
    {
      title: t("groups.Resources"),
      links: [
        { label: t("links.help"), href: "/ajuda" },
        { label: t("links.waitlist"), href: "/precos" },
      ],
    },
    {
      title: t("groups.Legal"),
      links: [
        { label: t("links.terms"), href: "/termos" },
        { label: t("links.privacy"), href: "/privacidade" },
      ],
    },
  ]

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <Image
              src="/logo-cor.png"
              alt="pryntio logo"
              width={32}
              height={32}
              className="w-[80%] h-11 rounded-lg flex items-center justify-center"
            />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
              {t("brandDescription")}
            </p>
          </div>

          {/* Links */}
          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-foreground/60 uppercase tracking-widest">{group.title}</p>
              <ul className="flex flex-col gap-2">
                {group.links.map(({ label, href }) => (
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
            &copy; {new Date().getFullYear()} Pryntio. {t("copyright")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("madeFor")}
          </p>
        </div>
      </div>
    </footer>
  )
}
