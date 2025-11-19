import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'he'];

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Validate that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale)) {
    locale = 'en';
  }

  return {
    locale,
    messages: (await import(`../content/${locale}.json`)).default
  };
});