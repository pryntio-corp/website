'use client'

import Benefits from "./_components/Benefits";
import Features from "./_components/Features";
import FinalCTA from "./_components/FinalCTA";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark text-[#F3F4F6]">
      <main>
        <Hero />
        <Benefits />
        <Features />
        <FinalCTA />
      </main>
    </div>
  )
}