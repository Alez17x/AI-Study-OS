import { useDocumentTitle } from '@/app/useDocumentTitle'
import { Navbar } from '@/widgets/navbar'
import { Hero } from '@/widgets/hero'
import { AboutSection } from '@/widgets/about-section'
import { FeaturesSection } from '@/widgets/features-section'
import { PricingSection } from '@/widgets/pricing-section'
import { Footer } from '@/widgets/footer'

function SectionDivider() {
  return (
    <div className="max-w-[1100px] mx-auto px-6" aria-hidden="true">
      <div className="h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent" />
    </div>
  )
}

export function LandingPage() {
  useDocumentTitle('NuwelTash')
  return (
    <div className="min-h-screen bg-[#0a0d14] font-sans text-[#e8edf5]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <SectionDivider />
        <FeaturesSection />
        <SectionDivider />
        <PricingSection />
      </main>
      <Footer />
    </div>
  )
}
