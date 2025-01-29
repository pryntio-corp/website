import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import Image from "next/image"

export default function Features() {
  return (
    <section className="py-24 bg-dark-200">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Transform Your Design
                <br />
                Workflow Today
              </h2>
              <p className="text-gray-400">Experience the next generation of design tools built for modern teams.</p>
            </div>

            <div className="space-y-6">
              {[
                "AI-powered design suggestions",
                "Real-time collaboration features",
                "Advanced version control",
                "Custom workflow automation",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-mint" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="bg-primary hover:bg-primary-hover text-white transition-all duration-200">
              Start Free Trial
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-radial from-mint/20 via-transparent to-transparent opacity-50" />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Vn82REJUuPZFgpegW6cJL10q1DUnwp.png"
              alt="Dashboard Preview"
              width={800}
              height={600}
              className="rounded-xl border border-gray-800 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
