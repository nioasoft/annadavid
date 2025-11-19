import { useTranslations } from 'next-intl';
import { IconCard } from '../ui/IconCard';
import { User, Video, Globe } from 'lucide-react';

export default function ValueProps() {
  const t = useTranslations('home.value_props');

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <IconCard
        icon={User}
        title={t('personalized.title')}
        description={t('personalized.description')}
      />
      <IconCard
        icon={Video}
        title={t('virtual.title')}
        description={t('virtual.description')}
      />
      <IconCard
        icon={Globe}
        title={t('real_world.title')}
        description={t('real_world.description')}
      />
    </div>
  );
}
