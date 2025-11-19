'use server';

import { z } from 'zod';
import { sendContactEmail } from '@/lib/email';
import { getTranslations } from 'next-intl/server';

// Schema definition
const ContactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(9, 'Phone number is too short'),
  language: z.string(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactState = {
  success?: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    language?: string[];
    message?: string[];
    _form?: string[];
  };
  message?: string;
};

export async function submitContactForm(prevState: ContactState, formData: FormData): Promise<ContactState> {
  const t = await getTranslations('contact.form');
  
  // Extract data
  const rawData = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    language: formData.get('language') as string,
    message: formData.get('message') as string,
  };

  // Validate
  const validatedFields = ContactSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: t('error'),
    };
  }

  // Send email
  const result = await sendContactEmail(validatedFields.data);

  if (!result.success) {
    return {
      success: false,
      message: t('error'),
      errors: { _form: [t('error')] }
    };
  }

  return {
    success: true,
    message: t('success'),
  };
}
