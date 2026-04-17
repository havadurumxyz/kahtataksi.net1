interface RouteCardProps {
  number: string
  title: string
  description: string
}

export function RouteCard({ number, title, description }: RouteCardProps) {
  return (
    <div className="group bg-white rounded-2xl p-8 border border-[#F0F0F0] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
      <div className="w-8 h-8 rounded-full bg-[#FFB800] flex items-center justify-center text-[#111111] font-semibold text-sm mb-5">
        {number}
      </div>
      <div className="w-full h-[3px] bg-[#FFB800] rounded-full mb-5" />
      <h3 className="card-heading text-[#111111] mb-3">{title}</h3>
      <p className="body-text text-[#555555]">{description}</p>
    </div>
  )
}
