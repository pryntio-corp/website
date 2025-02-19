import { ThemeToggle } from "@/components/composed/ThemeToggle"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const router = useRouter()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-2xl text-primary">Pryntio</span>
        </Link>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          <Link href="#why-choose" className="transition-colors hover:text-primary">
            Por que escolher
          </Link>
          <Link href="#features" className="transition-colors hover:text-primary">
            Recursos
          </Link>
          <Link href="#pricing" className="transition-colors hover:text-primary">
            Preços
          </Link>
          <Link href="#contact" className="transition-colors hover:text-primary">
            Contato
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Button onClick={() => router.push('/auth')} variant="ghost" size="sm">
            Entrar
          </Button>
          <Button size="sm">Experimente Grátis</Button>
        </div>
      </div>
    </header>
  )
}
