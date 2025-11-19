import {getRequestConfig} from 'next-intl/server';
import {routing} from './navigation';
import {notFound} from 'next/navigation';

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;

  // If no locale is provided, or it's invalid, use default
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../content/${locale}.json`)).default
  };
});