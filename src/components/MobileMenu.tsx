interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: { label: string; href: string }[]
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void
}

export function MobileMenu({ isOpen, onClose, links, onNavClick }: MobileMenuProps) {
  return (
    <div
      className={`fixed top-16 left-0 right-0 z-[999] bg-white shadow-lg transition-all duration-300 ease-out md:hidden ${
        isOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-4 opacity-0 pointer-events-none'
      }`}
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}
    >
      <nav className="flex flex-col">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              onNavClick(e, link.href)
              onClose()
            }}
            className="flex items-center justify-center h-14 text-[#111111] text-base border-b border-[#F0F0F0] last:border-b-0 hover:bg-[#FFF3D6] transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
        <a
          href="tel:+905000000000"
          className="flex items-center justify-center h-14 bg-[#FFB800] text-[#111111] font-semibold"
        >
          Hemen Ara
        </a>
      </nav>
    </div>
  )
}
