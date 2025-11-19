import { useTranslations } from 'next-intl';
import { Card } from '../ui/Card';
import { Briefcase, Plane, GraduationCap, BookOpen } from 'lucide-react';

export default function HomeClient() {
  const t = useTranslations('home');
  
  const audiences = [
    {
      key: 'business',
      icon: Briefcase,
    },
    {
      key: 'travel',
      icon: Plane,
    },
    {
      key: 'test_prep',
      icon: GraduationCap,
    },
    {
      key: 'general',
      icon: BookOpen, // Changed from TrendingUp to BookOpen to match what's likely in lucide
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      {audiences.map((audience) => {
        const Icon = audience.icon;
        return (
          <Card key={audience.key} className="flex flex-col items-center text-center p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-2xl">
            <div className="p-4 rounded-xl bg-accent-tertiary text-accent-primary mb-6 transition-transform duration-300">
              <Icon className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-xl mb-3 text-primary leading-tight">
              {t(`target_audiences.${audience.key}.title`)}
            </h3>
            <p className="text-secondary text-base leading-relaxed">
              {t(`target_audiences.${audience.key}.description`)}
            </p>
          </Card>
        );
      })}
    </div>
  );
}
