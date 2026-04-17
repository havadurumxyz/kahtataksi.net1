import { Shield, Clock, CreditCard, Phone, MapPin, Star, Users, Zap, Headphones } from 'lucide-react'
import { SectionHeader } from '@/components/SectionHeader'
import { FeatureCard } from '@/components/FeatureCard'
import { ScrollReveal } from '@/components/ScrollReveal'

const features = [
  {
    icon: Shield,
    title: 'Güvenli Şoförler',
    description: 'Tüm şoförlerimiz adli sicil kaydı temiz, profesyonel ehliyete sahip ve deneyimlidir. Yolculuğunuz boyunca güvenliğiniz bizim önceliğimiz.',
  },
  {
    icon: Clock,
    title: '7/24 Hizmet',
    description: 'Gece gündüz demeden, tatil veya bayram fark etmeksizin 7 gün 24 saat hizmetinizdeyiz. Bir telefon kadar yakınınızdayız.',
  },
  {
    icon: CreditCard,
    title: 'Nakit ve Kredi Kartı',
    description: 'Nakit ödemenin yanında kredi kartı ve temassız ödeme imkanı sunuyoruz. Dijital cüzdan uygulamalarıyla da ödeme yapabilirsiniz.',
  },
  {
    icon: Phone,
    title: 'Hızlı Çağrı',
    description: 'Hızlı çağrı hattı üzerinden dakikalar içinde aracınızı yönlendiriyoruz. Beklemeden, hızlı ve pratik taksi çağırma deneyimi.',
  },
  {
    icon: MapPin,
    title: 'Tüm Adreslere Hizmet',
    description: "Kahta'nın en uzak mahallesinden Adıyaman'ın her köşesine kadar hizmet veriyoruz. Gitmek istediğiniz her yere güvenle ulaştırıyoruz.",
  },
  {
    icon: Star,
    title: 'Profesyonel Hizmet',
    description: 'Temiz araçlarımız, kibar şoförlerimiz ve zamanında hizmet anlayışımızla profesyonel bir yolculuk deneyimi sunuyoruz.',
  },
  {
    icon: Users,
    title: 'Geniş Araç Filosu',
    description: 'Ekonomik sedanlardan VIP lüks araçlara kadar geniş araç filomuzla her ihtiyaca uygun çözüm sunuyoruz.',
  },
  {
    icon: Zap,
    title: 'Anında Bildirim',
    description: 'Çağrı kaydınız anında sistemimize düşer ve size teyit mesajı gönderilir. Şoförünüz yola çıktığında konum bilgisi alırsınız.',
  },
  {
    icon: Headphones,
    title: 'Müşteri Desteği',
    description: 'Özel müşteri hizmetleri ekibimiz her türlü soru, öneri ve şikayetinizde size yardımcı olmaktan mutluluk duyar.',
  },
]

export function WhyChooseSection() {
  return (
    <section
      id="neden-biz"
      className="bg-white"
      style={{ paddingTop: '100px', paddingBottom: '100px' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="NEDEN BİZ?"
          title="Güvenli Yolculuk, Mutlu Müşteri"
          subtitle="Yılların tecrübesi ve profesyonel ekibimizle hizmetinizdeyiz."
          align="center"
        />

        <ScrollReveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-[72px]"
          y={50}
          stagger={0.08}
          duration={0.6}
          selector=".feature-card-wrapper"
        >
          {features.map((feature) => (
            <div key={feature.title} className="feature-card-wrapper">
              <FeatureCard {...feature} />
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
