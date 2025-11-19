import { useTranslations } from 'next-intl';
import { Link } from '@/lib/navigation';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import ValueProps from '@/components/sections/ValueProps';
import TargetAudiences from '@/components/sections/TargetAudiences';
import { Section } from '@/components/ui/Section';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <div className="flex flex-col gap-20 md:gap-32">
      {/* Hero Section */}
      <Section className="pb-0 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16">
            <div className="flex-1 space-y-8 text-center md:text-start">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight">
                {t('hero.title')}
              </h1>
              <p className="text-xl md:text-2xl text-secondary max-w-2xl leading-relaxed">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    {t('hero.cta_primary')}
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    {t('hero.cta_secondary')}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-accent-tertiary/50 rounded-2xl overflow-hidden backdrop-blur-sm border-4 border-white/50 shadow-2xl flex items-center justify-center p-8 transition-transform hover:scale-105 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] duration-300">
                {/* Logo as hero image placeholder */}
                <div className="relative w-full h-full">
                  <Image
                    src="/images/ANNADAVIDLOGO.png"
                    alt="Hana David"
                    fill
                    className="object-contain"
                    priority
                    quality={90}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Value Props Section */}
      <Section className="bg-background">
        <ValueProps />
      </Section>

      {/* Target Audiences Section */}
      <Section className="bg-accent-tertiary/30 rounded-3xl my-0">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 leading-tight">
              {t('target_audiences.general.title')}
            </h2>
            <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto leading-relaxed">
              Whether you are a professional, a student, or a traveler, I have a plan for you.
            </p>
          </div>
          <TargetAudiences />
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="mb-0">
        <div className="max-w-6xl mx-auto">
          <div className="bg-primary text-white rounded-3xl p-8 md:p-16 text-center md:text-start flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className="space-y-6 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">{t('cta_section.title')}</h2>
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
                {t('cta_section.description')}
              </p>
            </div>
            <Link href="/contact" className="w-full md:w-auto">
              <Button variant="secondary" size="lg" className="w-full md:w-auto whitespace-nowrap text-primary-foreground font-bold">
                {t('cta_section.button')}
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
