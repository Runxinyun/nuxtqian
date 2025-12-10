export default defineNuxtConfig({
  modules: [
    '@element-plus/nuxt',
    'dayjs-nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    '@nuxtjs/device',
    '@nuxtjs/sitemap',
  ],

  routeRules: {
    '/console/**': { ssr: false }, // 匹配 /console 及其所有子路由
  },
  sitemap: {
    autoI18n: true, // 是否自动生成多语言 sitemap（结合 @nuxtjs/i18n 使用）
    enabled: true, // 是否启用 sitemap 模块
    include: ['/**'], // 包含的路径规则
    exclude: ['/console/**'], // 排除的路径规则
    runtimeCacheStorage: false, // 是否开启运行时缓存
    xsl: false, // 是否生成 .xsl 样式文件
    autoLastmod: true, // 是否自动生成 <lastmod>
  },
  i18n: {
    // 移除 lazy，因为语言包已内嵌
    locales: [
      { code: 'zh', iso: 'zh-CN' },
      { code: 'zh-TW', iso: 'zh-TW' },
      { code: 'en', iso: 'en-US' },
    ],
    defaultLocale: 'zh',
    strategy: 'prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_lang',
      alwaysRedirect: false,
    },
    vueI18n: '~/i18n.config.ts', // 添加此行以明确指定配置文件
  },
  icon: {
    serverBundle: 'remote', // 预加载所有图标到服务端
  },
  devServer: {
    port: 3006,
  },

  css: ['./style/reset.css', './style/global.css'],

  compatibilityDate: '2025-03-07',
  nitro: {
    externals: {
      external: ['echarts', 'echarts-liquidfill'],
    },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },

    // build: {
    //   minify: 'terser',
    //   terserOptions: {
    //     compress: {
    //       drop_debugger: true,
    //       pure_funcs: ['console.log', 'console.info'], // 更安全
    //     },
    //   },
    // },
  },
});
