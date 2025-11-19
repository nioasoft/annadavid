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
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map(({ key, icon: Icon }) => (
            <Card key={key} className="p-10 flex flex-col h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-3xl">
              <div className="w-16 h-16 rounded-2xl bg-accent-tertiary text-accent-primary flex items-center justify-center mb-8">
                <Icon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 leading-tight">
                {t(`items.${key}.title`)}
              </h2>
              <p className="text-secondary text-lg leading-relaxed mb-8 flex-grow">
                {t(`items.${key}.description`)}
              </p>
              <div className="pt-6 border-t border-border-light">
                <span className="text-sm font-bold text-primary uppercase tracking-wide block mb-3">
                  Best For:
                </span>
                <span className="text-base text-secondary bg-gray-100 px-3 py-2 rounded-full inline-block">
                  {t(`items.${key}.ideal_for`)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-background">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-primary text-white rounded-3xl p-10 md:p-20 shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1 border-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-10 leading-tight">
                  {t('features.title')}
                </h2>
                <ul className="space-y-5">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <li key={index} className="flex items-center gap-4">
                      <CheckCircle2 className="w-7 h-7 text-accent-secondary flex-shrink-0" />
                      <span className="text-xl font-medium leading-relaxed">
                        {t(`features.items.${index}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center items-center lg:items-end text-center lg:text-right space-y-8">
                <p className="text-gray-200 text-xl max-w-md leading-relaxed">
                  Ready to start your personalized learning journey?
                </p>
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="w-full md:w-auto text-lg px-8 py-6">
                    Start Now
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
