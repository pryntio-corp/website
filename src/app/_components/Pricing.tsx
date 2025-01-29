import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Basic",
    price: "$24",
    description: "Perfect for small teams",
    features: ["Up to 5 team members", "Basic analytics", "Basic integrations", "Email support"],
  },
  {
    name: "Pro",
    price: "$36",
    description: "Best for growing teams",
    features: [
      "Up to 20 team members",
      "Advanced analytics",
      "All integrations",
      "Priority support",
      "Custom branding",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$48",
    description: "For large organizations",
    features: [
      "Unlimited team members",
      "Custom analytics",
      "Custom integrations",
      "24/7 phone support",
      "Advanced security",
      "Custom contracts",
    ],
  },
]

export default function Pricing() {
  return (
    <div id="pricing" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Transparent Solutions,
            <br />
            Tailored Plans
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Choose the perfect plan that suits your needs.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl p-6 ${
                plan.highlighted ? "bg-gradient-to-b from-mint/20 to-transparent border border-mint/30" : "bg-dark-100"
              }`}
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm">
                    <Check className={`h-5 w-5 mr-2 ${plan.highlighted ? "text-mint" : "text-gray-400"}`} />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${
                  plan.highlighted ? "bg-mint text-dark hover:bg-mint-400" : "bg-dark-50 text-white hover:bg-dark-100"
                }`}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
