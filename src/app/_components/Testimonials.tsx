import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "VisualFlow has completely transformed how our design team collaborates. The real-time features are game-changing.",
    author: "Sarah Chen",
    role: "Creative Director",
    company: "Design Studio Co.",
  },
  {
    quote: "The AI-powered tools have significantly reduced our production time while maintaining high-quality output.",
    author: "Marcus Rodriguez",
    role: "Lead Designer",
    company: "Creative Agency",
  },
  {
    quote: "Finally, a tool that understands the needs of modern visual communication teams. Absolutely love it!",
    author: "Emma Thompson",
    role: "Brand Manager",
    company: "Global Brands Inc.",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#F3F4F6] mb-4">Trusted by Creative Teams</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">See what industry leaders are saying about VisualFlow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700 hover:border-[#10B981] transition-colors">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-[#10B981] mb-4" />
                <p className="text-gray-300 mb-6">&quot;{testimonial.quote}&quot;</p>
                <div>
                  <p className="font-semibold text-[#F3F4F6]">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
