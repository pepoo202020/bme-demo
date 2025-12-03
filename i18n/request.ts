import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  // This typically comes from the middleware, but we can also use the requestLocale
  let locale = await requestLocale;
 
  // Ensure that the incoming `locale` is valid
  if (!locale || !['en', 'ar'].includes(locale)) {
    locale = 'en';
  }
 
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
