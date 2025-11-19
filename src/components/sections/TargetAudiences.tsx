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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {audiences.map((audience) => {
        const Icon = audience.icon;
        return (
          <Card key={audience.key} className="flex flex-col items-center text-center p-6 hover:shadow-md transition-shadow">
            <div className="p-3 rounded-full bg-accent-tertiary text-accent-primary mb-4">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-primary">
              {t(`target_audiences.${audience.key}.title`)}
            </h3>
            <p className="text-secondary text-sm">
              {t(`target_audiences.${audience.key}.description`)}
            </p>
          </Card>
        );
      })}
    </div>
  );
}
