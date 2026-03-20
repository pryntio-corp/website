"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { Link } from "@/i18n/routing"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { LanguageSwitcher } from "@/components/language-switcher"

export function Navbar() {
  const t = useTranslations("Navbar")
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navLinks = [
    { label: t("platform"), href: "/#plataforma" },
    { label: t("howItWorks"), href: "/#como-funciona" },
    { label: t("pricing"), href: "/precos" },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2 group">
            <Image
              src="/logo-cor.png"
              alt="pryntio logo"
              width={32}
              height={32}
              className="w-auto h-10 rounded-lg flex items-center justify-center"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href="/precos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("joinList")}
            </Link>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-4" asChild>
              <Link href="/precos">{t("guaranteeSpot")}</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              className="p-2 rounded-lg hover:bg-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t("openMenu")}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 pt-2 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex flex-col gap-2 border-t border-border mt-2">
            <Link href="/precos" className="text-sm font-medium text-muted-foreground px-4 py-2" onClick={() => setIsOpen(false)}>
              {t("joinList")}
            </Link>
            <Button className="w-full justify-center" asChild onClick={() => setIsOpen(false)}>
              <Link href="/precos">{t("guaranteeSpot")}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
