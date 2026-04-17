import { type LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group p-6 transition-all duration-250">
      <div className="w-14 h-14 rounded-full bg-[#EDF4FA] flex items-center justify-center mb-5 transition-all duration-250 group-hover:bg-[#FFF3D6]">
        <Icon
          size={24}
          className="text-[#4682B4] transition-colors duration-250 group-hover:text-[#111111]"
        />
      </div>
      <h3 className="card-heading text-[#111111] mb-3">{title}</h3>
      <p className="body-text text-[#555555]">{description}</p>
    </div>
  )
}
