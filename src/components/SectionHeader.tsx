import { ScrollReveal } from './ScrollReveal'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center' }: SectionHeaderProps) {
  return (
    <ScrollReveal
      className={align === 'center' ? 'text-center' : 'text-left'}
      y={30}
      stagger={0.1}
      duration={0.6}
    >
      <div className="flex items-center gap-2 mb-4 justify-start">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] inline-block" />
        <span className="section-eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-title" style={{ maxWidth: '700px', marginLeft: align === 'center' ? 'auto' : '0', marginRight: align === 'center' ? 'auto' : '0' }}>
        {title}
      </h2>
      {subtitle && (
        <p
          className="section-subtitle mt-4"
          style={{
            maxWidth: '600px',
            marginLeft: align === 'center' ? 'auto' : '0',
            marginRight: align === 'center' ? 'auto' : '0',
          }}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
