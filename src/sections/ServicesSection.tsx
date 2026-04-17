import { SectionHeader } from '@/components/SectionHeader'
import { RouteCard } from '@/components/RouteCard'
import { ScrollReveal } from '@/components/ScrollReveal'

const routes = [
  {
    number: '01',
    title: 'Kahta Merkez İçi Ulaşım',
    description: "Kahta'nın tüm mahallelerine ve semtlerine hızlı ve güvenli ulaşım. İş yerlerine, hastanelere, kamu kurumlarına ve ev adreslerinize konforlu bir şekilde ulaşmanızı sağlıyoruz.",
  },
  {
    number: '02',
    title: 'Nemrut Dağı Turu',
    description: "Dünya mirası Nemrut Dağı'na güvenli ve konforlu ulaşım. Gün doğumu ve gün batımı turları için özel transfer hizmeti. Deneyimli şoförlerimizle unutulmaz bir yolculuk deneyimi.",
  },
  {
    number: '03',
    title: 'Adıyaman Havalimanı Transferi',
    description: "Adıyaman Havalimanı'ndan Kahta'ya veya Kahta'dan havalimanına güvenli transfer hizmeti. Uçuş saatlerinize göre planlanmış, zamanında ve konforlu ulaşım çözümü.",
  },
  {
    number: '04',
    title: 'Adıyaman Şehir Merkezi',
    description: "Kahta'dan Adıyaman şehir merkezine, otogara veya istediğiniz her adrese hızlı ulaşım. Şehirlerarası yolculuklarınızda güvenli ve konforlu bir alternatif.",
  },
]

export function ServicesSection() {
  return (
    <section
      id="hizmetler"
      className="bg-white"
      style={{ paddingTop: '100px', paddingBottom: '100px' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="HİZMETLERİMİZ"
          title="Kahta'nın En Güvenilir Taksi Hizmeti"
          subtitle="7 gün 24 saat hizmetinizdeyiz. Adıyaman'ın her noktasına, havalimanı transferlerinden şehir içi ulaşıma, güvenli ve konforlu yolculuk deneyimi sunuyoruz."
          align="left"
        />

        <ScrollReveal
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16"
          y={50}
          stagger={0.15}
          duration={0.6}
          selector=".route-card-wrapper"
        >
          {routes.map((route) => (
            <div key={route.number} className="route-card-wrapper">
              <RouteCard {...route} />
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
