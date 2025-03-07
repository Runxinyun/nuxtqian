import en from './i18n/locales/en.json';
import zh from './i18n/locales/zh.json';
import tw from './i18n/locales/zh-TW.json';

export default defineI18nConfig(() => ({
  legacy: false, // 是否兼容之前
  fallbackLocale: 'zh', // 区配不到的语言
  messages: {
    en: en,
    zh: zh,
    'zh-TW': tw,
  },
}));
