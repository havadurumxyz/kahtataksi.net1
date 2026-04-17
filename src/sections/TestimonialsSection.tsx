import { SectionHeader } from '@/components/SectionHeader'
import { TestimonialSlider } from '@/components/TestimonialSlider'

export function TestimonialsSection() {
  return (
    <section
      id="yorumlar"
      style={{
        background: '#FFF3D6',
        paddingTop: '100px',
        paddingBottom: '100px',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="MÜŞTERİ YORUMLARI"
          title="Bizi Tercih Edenler Ne Diyor?"
          align="center"
        />
        <TestimonialSlider />
      </div>
    </section>
  )
}
