import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import ContactForm from '@/components/sections/ContactForm';
import { Mail, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');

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
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Alternative Contact */}
            <Card className="p-8 rounded-2xl transition-all hover:shadow-xl hover:-translate-y-1">
              <h3 className="text-2xl font-bold mb-6 text-primary leading-tight">
                {t('alternative.title')}
              </h3>
              <p className="text-secondary text-lg leading-relaxed mb-8">
                {t('alternative.description')}
              </p>
              <div className="space-y-6 pt-6 border-t border-border-light">
                <p className="font-bold text-primary text-sm uppercase tracking-wide">
                  {t('alternative.direct')}
                </p>
                <a href="mailto:hana@example.com" className="flex items-center gap-4 text-secondary hover:text-accent-primary transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-accent-tertiary flex items-center justify-center text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">anna.destiny113@slmails.com</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-secondary hover:text-accent-primary transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-accent-tertiary flex items-center justify-center text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">+972-50-123-4567</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
