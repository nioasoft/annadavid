import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="flex flex-col">
      <Section className="bg-accent-tertiary/30">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
            {t('header.title')}
          </h1>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto leading-relaxed">
            {t('header.subtitle')}
          </p>
        </div>
      </Section>

      <Section>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <div className="prose prose-xl max-w-none text-secondary space-y-6">
              <p className="leading-relaxed text-lg">{t('story.p1')}</p>
              <p className="leading-relaxed text-lg">{t('story.p2')}</p>
              <p className="leading-relaxed text-lg">{t('story.p3')}</p>
              <p className="leading-relaxed text-lg">{t('story.p4')}</p>
            </div>

            <div className="p-10 bg-blue-50 rounded-3xl border border-blue-100 transition-all hover:shadow-lg hover:-translate-y-1">
              <h2 className="text-3xl font-bold text-primary mb-6 leading-tight">
                {t('philosophy.title')}
              </h2>
              <p className="text-secondary text-lg leading-relaxed">
                {t('philosophy.content')}
              </p>
            </div>
          </div>

          {/* Sidebar / Qualifications */}
          <div className="lg:col-span-1">
            <Card className="p-8 sticky top-24 border-t-4 border-t-accent-primary shadow-xl rounded-2xl transition-all hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-primary mb-8 pb-6 border-b border-border-light leading-tight">
                {t('qualifications.title')}
              </h3>
              <ul className="space-y-5">
                {[0, 1, 2, 3].map((index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="mt-2 min-w-3 w-3 h-3 rounded-full bg-accent-secondary flex-shrink-0" />
                    <span className="text-secondary font-medium leading-relaxed">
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
