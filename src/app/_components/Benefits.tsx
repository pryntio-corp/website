import { Layout, LineChart, Users, Zap } from "lucide-react"

const benefits = [
  {
    title: "Real-time Collaboration",
    description: "Work together seamlessly with your team in real-time on any design project.",
    icon: Users,
  },
  {
    title: "Advanced Analytics",
    description: "Track project progress and team performance with detailed insights.",
    icon: LineChart,
  },
  {
    title: "Lightning Fast",
    description: "Experience instant updates and smooth performance across all devices.",
    icon: Zap,
  },
  {
    title: "Smart Layouts",
    description: "Intelligent layout suggestions powered by advanced AI technology.",
    icon: Layout,
  },
]

export default function Benefits() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-mint-700/10 via-transparent to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Cutting-edge Features Designed
            <br />
            to Boost Efficiency
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to streamline your design workflow in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group relative p-6 bg-dark-200/50 rounded-xl border border-gray-800 hover:border-mint/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-mint/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-mint/10 text-mint mb-4 group-hover:bg-mint/20 transition-colors">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
