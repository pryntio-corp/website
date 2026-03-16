import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { FeaturesSection } from "@/components/features-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { AudienceSection } from "@/components/audience-section"
import { VisionSection } from "@/components/vision-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <FeaturesSection />
        <BeforeAfterSection />
        <AudienceSection />
        <VisionSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
