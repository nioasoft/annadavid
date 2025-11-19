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
    <div className="flex flex-col gap-12 md:gap-20">
      {/* Hero Section */}
      <Section className="pb-0 md:pb-12">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-start">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-secondary max-w-2xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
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
            <div className="relative w-64 h-64 md:w-96 md:h-96 bg-accent-tertiary rounded-full overflow-hidden border-4 border-white shadow-xl">
               {/* Placeholder for Anna's image - using the logo for now as requested or a placeholder */}
               <div className="absolute inset-0 flex items-center justify-center bg-blue-50 text-blue-200">
                  <Image 
                    src="/images/ANNADAVIDLOGO.png" 
                    alt="Anna David" 
                    width={400} 
                    height={400} 
                    className="object-cover"
                    priority
                  />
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
      <Section className="bg-accent-tertiary/30 py-16 rounded-3xl my-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">{t('target_audiences.general.title')}</h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Whether you are a professional, a student, or a traveler, I have a plan for you.
          </p>
        </div>
        <TargetAudiences />
      </Section>

      {/* CTA Section */}
      <Section className="mb-20">
        <div className="bg-primary text-white rounded-2xl p-8 md:p-12 text-center md:text-start flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl font-bold">{t('cta_section.title')}</h2>
            <p className="text-gray-300 text-lg">
              {t('cta_section.description')}
            </p>
          </div>
          <Link href="/contact">
            <Button variant="secondary" size="lg" className="whitespace-nowrap text-primary-foreground font-bold">
              {t('cta_section.button')}
            </Button>
          </Link>
        </div>
      </Section>
    </div>
  );
}
