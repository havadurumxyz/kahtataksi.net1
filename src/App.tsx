import { Header } from '@/components/Header'
import { HeroSection } from '@/sections/HeroSection'
import { ServicesSection } from '@/sections/ServicesSection'
import { WhyChooseSection } from '@/sections/WhyChooseSection'
import { TestimonialsSection } from '@/sections/TestimonialsSection'
import { CTAFooter } from '@/sections/CTAFooter'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <CTAFooter />
      </main>
    </div>
  )
}

export default App
