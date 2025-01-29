import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-mint-700/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Vn82REJUuPZFgpegW6cJL10q1DUnwp.png')] bg-cover bg-center opacity-10" />

      <div className="relative container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mint/10 text-mint text-sm">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint"></span>
            </span>
            Now Available for Early Access
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Design Workflows that
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mint to-mint-500">
              Scale with Your Team
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transform your design process with our powerful collaboration tools. Built for modern design teams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary-hover text-white transition-all duration-200 px-8">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              View Demo
            </Button>
          </div>

          <div className="pt-12 border-t border-gray-800 mt-16">
            <p className="text-sm text-gray-500 mb-4">Trusted by industry leaders</p>
            <div className="flex justify-center gap-8 grayscale opacity-40 hover:opacity-60 transition-opacity">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-24 bg-white/10 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
