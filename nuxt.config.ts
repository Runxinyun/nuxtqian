export default defineNuxtConfig({
  modules: [
    '@element-plus/nuxt',
    'dayjs-nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    '@nuxtjs/device',
  ],
  i18n: {
    // 移除 lazy，因为语言包已内嵌
    locales: [
      { code: 'zh', iso: 'zh-CN' },
      { code: 'zh-TW', iso: 'zh-TW' },
      { code: 'en', iso: 'en-US' },
    ],
    defaultLocale: 'zh',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_lang',
      alwaysRedirect: false,
    },
    vueI18n: './i18n.config.ts', // 添加此行以明确指定配置文件
  },
  devServer: {
    port: 3006,
  },
  css: ['./style/reset.css', './style/global.css'],
  runtimeConfig: {
    public: {
      baseUrl: 'https://template.reckonkvm.com/member-api',
    },
  },
});
