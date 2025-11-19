import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import ContactForm from '@/components/sections/ContactForm';
import { Mail, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <div className="flex flex-col">
      <Section className="bg-accent-tertiary/30 pb-16 pt-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">{t('header.title')}</h1>
          <p className="text-xl text-secondary">{t('header.subtitle')}</p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
             <ContactForm />
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Alternative Contact */}
            <div className="bg-surface p-6 rounded-xl border border-border-light shadow-sm">
              <h3 className="font-bold text-lg mb-4">{t('alternative.title')}</h3>
              <p className="text-secondary mb-6">
                {t('alternative.description')}
              </p>
              <div className="space-y-4 pt-6 border-t border-border-light">
                <p className="font-medium text-primary text-sm uppercase tracking-wide">
                  {t('alternative.direct')}
                </p>
                <a href="mailto:channa@example.com" className="flex items-center gap-3 text-secondary hover:text-accent-primary transition-colors">
                  <div className="w-8 h-8 rounded-full bg-accent-tertiary flex items-center justify-center text-accent-primary">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>anna.destiny113@slmails.com</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-secondary hover:text-accent-primary transition-colors">
                   <div className="w-8 h-8 rounded-full bg-accent-tertiary flex items-center justify-center text-accent-primary">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <span>+972-50-123-4567</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
