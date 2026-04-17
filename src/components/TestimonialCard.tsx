import { Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  name: string
  location: string
}

export function TestimonialCard({ quote, name, location }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-[#F0F0F0] flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)]">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={18} className="text-[#FFB800] fill-[#FFB800]" />
        ))}
      </div>
      <p className="testimonial-quote text-[#1a1a1a] mb-6">&ldquo;{quote}&rdquo;</p>
      <p className="testimonial-name text-[#111111]">{name}</p>
      <p className="caption-text text-[#333333] mt-1">{location}</p>
    </div>
  )
}
