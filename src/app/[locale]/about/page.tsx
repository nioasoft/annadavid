import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="flex flex-col">
      <Section className="bg-accent-tertiary/30 pb-16 pt-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">{t('header.title')}</h1>
          <p className="text-xl text-secondary">{t('header.subtitle')}</p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="prose prose-lg max-w-none text-secondary">
              <p className="leading-relaxed">{t('story.p1')}</p>
              <p className="leading-relaxed">{t('story.p2')}</p>
              <p className="leading-relaxed">{t('story.p3')}</p>
              <p className="leading-relaxed">{t('story.p4')}</p>
            </div>

            <div className="mt-12 p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <h2 className="text-2xl font-bold text-primary mb-4">{t('philosophy.title')}</h2>
              <p className="text-secondary leading-relaxed">
                {t('philosophy.content')}
              </p>
            </div>
          </div>

          {/* Sidebar / Qualifications */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 border-t-4 border-t-accent-primary shadow-md">
              <h3 className="text-xl font-bold text-primary mb-6 pb-4 border-b border-border-light">
                {t('qualifications.title')}
              </h3>
              <ul className="space-y-4">
                {[0, 1, 2, 3].map((index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 min-w-2 w-2 h-2 rounded-full bg-accent-secondary" />
                    <span className="text-secondary font-medium">
                      {t(`qualifications.items.${index}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
