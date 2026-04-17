import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { MobileMenu } from './MobileMenu'

const navLinks = [
  { label: 'Hizmetlerimiz', href: '#hizmetler' },
  { label: 'Neden Biz?', href: '#neden-biz' },
  { label: 'Müşteri Yorumları', href: '#yorumlar' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] h-16 flex items-center border-b transition-all duration-500 ease-out ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
        style={{
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderColor: '#F0F0F0',
        }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-1" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="text-[#111111] font-bold text-lg tracking-tight">KAHTA TAKSİ</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] inline-block mt-1" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link-underline text-[#333333] hover:text-[#111111] text-sm font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+905000000000"
              className="hidden sm:flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A500] text-[#111111] btn-text px-6 py-2.5 rounded-full transition-all duration-250 hover:scale-[1.02]"
            >
              <Phone size={16} />
              Hemen Ara
            </a>
            <a
              href="tel:+905000000000"
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#FFB800] text-[#111111]"
            >
              <Phone size={18} />
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} className="text-[#111111]" /> : <Menu size={24} className="text-[#111111]" />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        onNavClick={handleNavClick}
      />
    </>
  )
}
