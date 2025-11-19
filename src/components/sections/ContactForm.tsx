'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { submitContactForm, ContactState } from '@/app/actions';
import { Button } from '../ui/Button';
import { Loader2 } from 'lucide-react';

const initialState: ContactState = {
  success: false,
  message: '',
  errors: {},
};

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-6 bg-surface p-6 md:p-8 rounded-xl shadow-sm border border-border-light">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-primary">
            {t('name')}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full rounded-lg border border-border-medium px-4 py-2.5 text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
          {state.errors?.name && <p className="text-sm text-red-500">{state.errors.name[0]}</p>}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-primary">
            {t('email')}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-border-medium px-4 py-2.5 text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
          {state.errors?.email && <p className="text-sm text-red-500">{state.errors.email[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Phone */}
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium text-primary">
            {t('phone')}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full rounded-lg border border-border-medium px-4 py-2.5 text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
          {state.errors?.phone && <p className="text-sm text-red-500">{state.errors.phone[0]}</p>}
        </div>

        {/* Language */}
        <div className="space-y-2">
          <label htmlFor="language" className="block text-sm font-medium text-primary">
            {t('language')}
          </label>
          <select
            id="language"
            name="language"
            className="w-full rounded-lg border border-border-medium px-4 py-2.5 text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
            defaultValue="English"
          >
            <option value="English">English</option>
            <option value="Hebrew">עברית</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-primary">
          {t('message')}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={t('message_placeholder')}
          className="w-full rounded-lg border border-border-medium px-4 py-2.5 text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 resize-none"
        />
        {state.errors?.message && <p className="text-sm text-red-500">{state.errors.message[0]}</p>}
      </div>

      {state.message && (
        <div className={`p-4 rounded-lg ${state.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {state.message}
        </div>
      )}

      <Button
        type="submit"
        className="w-full md:w-auto"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          t('submit')
        )}
      </Button>
    </form>
  );
}
