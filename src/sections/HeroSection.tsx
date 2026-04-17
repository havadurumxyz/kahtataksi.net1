import { useState, useEffect, useCallback } from 'react'
import { Phone, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    image: '/images/slide1.jpg',
    title: '7/24 Güvenilir Taksi Hizmeti',
    subtitle: "Kahta'nın her noktasına, günün her saati",
  },
  {
    image: '/images/slide2.jpg',
    title: 'Nemrut Dağı Turları',
    subtitle: 'Dünya mirasına konforlu ve güvenli ulaşım',
  },
  {
    image: '/images/slide3.jpg',
    title: 'Konforlu ve Güvenli Yolculuk',
    subtitle: 'Profesyonel şoförlerimizle hizmetinizdeyiz',
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', background: '#111111' }}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            opacity: currentSlide === index ? 1 : 0,
            zIndex: currentSlide === index ? 1 : 0,
          }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{ background: 'rgba(0, 0, 0, 0.65)' }}
      />

      {/* Content */}
      <div className="absolute inset-0 z-[3] flex flex-col items-center justify-center text-center px-6">
        <div className="max-w-[800px]">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="transition-all duration-700 ease-out"
              style={{
                opacity: currentSlide === index ? 1 : 0,
                transform: currentSlide === index ? 'translateY(0)' : 'translateY(20px)',
                position: currentSlide === index ? 'relative' : 'absolute',
                pointerEvents: currentSlide === index ? 'auto' : 'none',
              }}
            >
              <h1
                className="text-white font-bold uppercase"
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  textShadow: '0 4px 30px rgba(0,0,0,0.5)',
                }}
              >
                {slide.title}
              </h1>
              <p
                className="text-white/80 mt-6"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  textShadow: '0 2px 15px rgba(0,0,0,0.5)',
                }}
              >
                {slide.subtitle}
              </p>
            </div>
          ))}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a
              href="tel:+905000000000"
              className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A500] text-[#111111] btn-text px-8 py-4 rounded-full transition-all duration-250 hover:scale-[1.02]"
            >
              <Phone size={18} />
              Hemen Ara
            </a>
            <a
              href="https://wa.me/905000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/30 hover:border-white text-white btn-text px-8 py-4 rounded-full transition-all duration-250 hover:scale-[1.02]"
            >
              <MessageCircle size={18} />
              WhatsApp'tan Yaz
            </a>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[4] w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200"
        aria-label="Önceki slayt"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[4] w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200"
        aria-label="Sonraki slayt"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[4] flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              currentSlide === index
                ? 'w-10 bg-[#FFB800]'
                : 'w-5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Slayt ${index + 1}`}
          />
        ))}
      </div>

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] pointer-events-none"
        style={{
          height: '80px',
          background: 'linear-gradient(to bottom, transparent, #111111)',
        }}
      />
    </section>
  )
}
