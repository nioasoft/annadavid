'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/navigation';
import { Button } from '../ui/Button';
import { Globe } from 'lucide-react';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'he' : 'en';
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      disabled={isPending}
      className="gap-2"
      aria-label={locale === 'en' ? 'Switch to Hebrew' : 'Switch to English'}
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium uppercase">{locale === 'en' ? 'עב' : 'EN'}</span>
    </Button>
  );
}
