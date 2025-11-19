import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Timeline } from '@/components/ui/Timeline';
import { Card } from '@/components/ui/Card';

export default function ProcessPage() {
  const t = useTranslations('process');

  const steps = [1, 2, 3, 4, 5].map((num) => ({
    title: t(`steps.${num}.title`),
    description: t(`steps.${num}.description`),
  }));

  return (
    <div className="flex flex-col">
      <Section className="bg-accent-tertiary/30 pb-16 pt-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">{t('header.title')}</h1>
          <p className="text-xl text-secondary">{t('header.subtitle')}</p>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto mb-20">
          <Timeline steps={steps} />
        </div>
      </Section>

      <Section className="bg-background mb-12">
        <Card className="max-w-3xl mx-auto p-8 md:p-12 border-t-4 border-t-accent-secondary">
          <h2 className="text-2xl font-bold text-center mb-2 text-primary">{t('expectations.title')}</h2>
          <p className="text-center text-secondary mb-8 max-w-2xl mx-auto">
            {t('expectations.intro')}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
            {[0, 1, 2, 3, 4].map((index) => (
              <div key={index} className="flex items-start gap-3">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0" />
                 <span className="text-primary font-medium">{t(`expectations.items.${index}`)}</span>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  );
}
