import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function Header() {
  return (
    <header className="border-b border-dark-50/10 backdrop-blur-md bg-dark-500/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cgBHbkJMX0waApTbQR4mTEN95fQ7Ln.png"
              alt="Mint Logo"
              width={32}
              height={32}
              className="h-8 w-auto"
            />
            <span className="ml-2 text-xl font-bold text-white">Mint</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#features" className="text-sm font-medium text-gray-300 hover:text-mint transition-colors">
              Features
            </Link>
            <Link href="#testimonials" className="text-sm font-medium text-gray-300 hover:text-mint transition-colors">
              Testimonials
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-gray-300 hover:text-mint transition-colors">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-dark-50">
              Log in
            </Button>
            <Button className="bg-mint text-dark hover:bg-mint-400 transition-colors">Get Template</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
