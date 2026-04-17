import { useState, useEffect, useCallback, useRef } from 'react'
import { TestimonialCard } from './TestimonialCard'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const testimonials = [
  {
    quote: "Kahta'da en güvenilir taksi hizmeti. Şoför bey çok kibar ve profesyoneldi. Araç temiz ve konforluydu. Kesinlikle tavsiye ederim!",
    name: 'Mehmet K.',
    location: 'Kahta',
  },
  {
    quote: "Nemrut Dağı turu için ayarladık. Tam zamanında geldiler ve muhteşem bir yolculuk oldu. Fiyatlar da çok uygun.",
    name: 'Ayşe Y.',
    location: 'Adıyaman',
  },
  {
    quote: "Havalimanı transferinde kullandım. Uçuşum gecikmişti ama sabırla beklediler. Gerçekten müşteri memnuniyeti odaklı bir hizmet.",
    name: 'Ali D.',
    location: 'İstanbul',
  },
  {
    quote: "7/24 hizmet vermeleri çok büyük avantaj. Gecenin bir yarısı bile hemen geliyorlar. Kahta'nın en iyi taksi hizmeti.",
    name: 'Fatma S.',
    location: 'Kahta',
  },
  {
    quote: "Kredi kartı ile ödeme imkanı sunmaları çok pratik. Araçlar temiz, şoförler güler yüzlü. Her zaman tercih ediyorum.",
    name: 'Hasan B.',
    location: 'Kahta',
  },
]

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const getItemsPerView = useCallback(() => {
    if (typeof window === 'undefined') return 1
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 768) return 2
    return 1
  }, [])

  const maxIndex = Math.max(0, testimonials.length - getItemsPerView())

  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, maxIndex)))
    },
    [maxIndex]
  )

  useEffect(() => {
    if (prefersReducedMotion) return
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [maxIndex, prefersReducedMotion])

  const handleMouseEnter = () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5000)
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    setStartX(e.pageX)
    setScrollLeft(currentIndex)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const x = e.pageX
    const diff = startX - x
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goTo(scrollLeft + 1)
      } else {
        goTo(scrollLeft - 1)
      }
      setIsDragging(false)
    }
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      className="mt-12"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={containerRef}
        className="overflow-hidden select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div
          className="flex gap-6 transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / getItemsPerView() + 2)}%)`,
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentIndex ? 'bg-[#FFB800]' : 'bg-[#F0F0F0]'
            }`}
            aria-label={`Slayt ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
