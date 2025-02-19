'use client'

import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import Features from "@/components/sections/Features";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/sections/Navbar";
import Pricing from "@/components/sections/Pricing";
import WhyChoose from "@/components/sections/WhyChoose";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10">
        <Navbar/>
        <Hero />
        <WhyChoose/>
        <Features/>
        <Pricing/>
        <CTA/>
        <Contact/>
        <Footer/>
      </div>
    </div>
  )
}