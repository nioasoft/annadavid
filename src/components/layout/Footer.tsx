'use client';

import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations();
  
  return (
    <footer className="border-t border-border-light bg-background py-12 text-sm mt-auto">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold text-primary">Anna David</span>
          <p className="text-secondary">{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
