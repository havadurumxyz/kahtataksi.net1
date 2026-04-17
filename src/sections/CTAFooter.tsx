import { Phone, MessageCircle } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

const quickLinks = [
  { label: 'Hizmetlerimiz', href: '#hizmetler' },
  { label: 'Neden Biz?', href: '#neden-biz' },
  { label: 'Müşteri Yorumları', href: '#yorumlar' },
]

export function CTAFooter() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section style={{ background: '#111111', paddingTop: '80px', paddingBottom: '48px' }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* CTA Block */}
        <ScrollReveal y={40} stagger={0.1} duration={0.6}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="section-eyebrow">HEMEN ARAYIN</span>
            </div>
            <h2 className="footer-cta text-white max-w-[900px] mx-auto">
              Yolculuğunuz Bir Telefon Uzaklığında
            </h2>
            <a
              href="tel:+905000000000"
              className="inline-block mt-6 text-[#FFB800] font-semibold text-2xl hover:underline"
            >
              0542 490 49 04
            </a>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="tel:+905000000000"
                className="flex items-center gap-2 bg-[#FFB800] hover:bg-[#E5A500] text-[#111111] btn-text px-8 py-3.5 rounded-full transition-all duration-250 hover:scale-[1.02]"
              >
                <Phone size={18} />
                Hemen Ara
              </a>
              <a
                href="https://wa.me/905000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-white/30 hover:border-white text-white btn-text px-8 py-3.5 rounded-full transition-all duration-250 hover:scale-[1.02]"
              >
                <MessageCircle size={18} />
                WhatsApp'tan Yaz
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Divider */}
        <div className="mt-16 mb-12 border-t border-white/10" />

        {/* Footer Grid */}
        <ScrollReveal
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          y={30}
          stagger={0.1}
          duration={0.6}
          selector=".footer-col"
        >
          {/* Brand */}
          <div className="footer-col">
            <p className="text-white font-bold text-lg tracking-tight">KAHTA TAKSİ</p>
            <p className="caption-text text-[#888888] mt-2">7/24 Güvenilir Taksi Hizmeti</p>
            <a
              href="tel:+905424904904"
              className="body-text text-[#888888] hover:text-white transition-colors duration-200 mt-2 inline-block"
            >
              0500 000 00 00
            </a>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <p className="text-white font-semibold text-sm mb-4">Hızlı Bağlantılar</p>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="body-text text-[#888888] hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <p className="text-white font-semibold text-sm mb-4">İletişim</p>
            <p className="body-text text-[#888888]">
               Kahta/Adıyaman
            </p>
            <a
              href="mailto:info@kahtataksi.net"
              className="body-text text-[#888888] hover:text-white transition-colors duration-200 mt-2 inline-block"
            >
              info@kahtataksi.net
            </a>
          </div>
        </ScrollReveal>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-white/5 text-center">
          <p className="caption-text text-[#888888]">
            2026 Kahta Taksi. Tüm Hakları Saklıdır.
          </p>
        </div>
      </div>
    </section>
  )
}
