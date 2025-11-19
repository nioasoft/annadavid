import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Briefcase, Plane, GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { Button } from '@/components/ui/Button';

export default function ServicesPage() {
  const t = useTranslations('services');

  const services = [
    { key: 'business', icon: Briefcase },
    { key: 'travel', icon: Plane },
    { key: 'test_prep', icon: GraduationCap },
    { key: 'general', icon: BookOpen },
  ];

  return (
    <div className="flex flex-col">
      <Section className="bg-accent-tertiary/30 pb-16 pt-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">{t('header.title')}</h1>
          <p className="text-xl text-secondary">{t('header.subtitle')}</p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map(({ key, icon: Icon }) => (
            <Card key={key} className="p-8 flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-accent-tertiary text-accent-primary flex items-center justify-center mb-6">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">{t(`items.${key}.title`)}</h2>
              <p className="text-secondary mb-6 flex-grow leading-relaxed">
                {t(`items.${key}.description`)}
              </p>
              <div className="pt-6 border-t border-border-light">
                <span className="text-sm font-bold text-primary uppercase tracking-wide block mb-2">
                  Best For:
                </span>
                <span className="text-sm text-secondary bg-gray-100 px-3 py-1 rounded-full inline-block">
                  {t(`items.${key}.ideal_for`)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-background mb-12">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-8">{t('features.title')}</h2>
              <ul className="space-y-4">
                {[0, 1, 2, 3, 4].map((index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent-secondary" />
                    <span className="text-lg font-medium">{t(`features.items.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center items-center lg:items-end text-center lg:text-right space-y-6">
              <p className="text-gray-300 text-lg max-w-md">
                Ready to start your personalized learning journey?
              </p>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="w-full md:w-auto">
                  Start Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
