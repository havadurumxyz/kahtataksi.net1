import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  stagger?: number
  y?: number
  x?: number
  duration?: number
  selector?: string
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  stagger = 0.1,
  y = 40,
  x = 0,
  duration = 0.6,
  selector,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useGSAP(() => {
    if (prefersReducedMotion || !containerRef.current) return

    const targets = selector
      ? containerRef.current.querySelectorAll(selector)
      : containerRef.current.children

    if (!targets || targets.length === 0) return

    gsap.set(targets, { opacity: 0, y, x })

    gsap.to(targets, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
      },
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
