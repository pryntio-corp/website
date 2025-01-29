import { Button } from "@/components/ui/button"

export default function CTA() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-mint/20 to-transparent opacity-30" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Take the Next Step with Mint</h2>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Join thousands of teams already using Mint to boost their productivity.
        </p>
        <div className="flex justify-center gap-4">
          <Button className="bg-mint text-dark hover:bg-mint-400">Buy Now</Button>
          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-dark-50">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}
