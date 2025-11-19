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
        <div className="max-w-5xl mx-auto">
          <Timeline steps={steps} />
        </div>
      </Section>

      <Section className="bg-background">
        <Card className="max-w-4xl mx-auto p-12 md:p-20 border-t-4 border-t-accent-secondary rounded-3xl transition-all hover:shadow-2xl hover:-translate-y-1">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary leading-tight">
            {t('expectations.title')}
          </h2>
          <p className="text-center text-lg md:text-xl text-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
            {t('expectations.intro')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {[0, 1, 2, 3, 4].map((index) => (
              <div key={index} className="flex items-start gap-4">
                 <div className="mt-2 w-2 h-2 rounded-full bg-accent-secondary shrink-0" />
                 <span className="text-primary font-medium text-lg leading-relaxed">
                   {t(`expectations.items.${index}`)}
                 </span>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  );
}
