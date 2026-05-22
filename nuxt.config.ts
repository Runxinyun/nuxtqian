export default defineNuxtConfig({
  runtimeConfig: {
    // 可选：SSR 服务端请求后端接口地址。不配置时按当前访问域名 + /member-api/member 走反向代理。
    apiBaseUrl: process.env.NUXT_API_BASE_URL || process.env.API_BASE_URL || '',
  },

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

  // 性能优化配置
  experimental: {
    payloadExtraction: false, // 禁用 payload 提取,减少请求数
    renderJsonPayloads: true, // 优化 JSON payload 渲染
    viewTransition: true, // 启用视图过渡动画
  },
  site: {
    url: 'https://www.reckonkvm.com', // 替换成你真实的线上域名
    name: 'Reckonkvm',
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
    // 这样爬虫访问 / 时，就是实打实的中文页面，不会跳转。
    strategy: 'prefix_except_default',

    // 【修改点 2】严格限制自动跳转
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_lang',
      // 关键：设为 true。只有当用户处于根路径 / 时才检测，
      // 避免用户在内页切换语言后又被切回来。
      redirectOn: 'root',
      // 建议：对于 SEO 站点，有时甚至建议直接关掉 fallbackRedirect
      // 或者设置为 false，尽量不让爬虫因为 header 被切到英文
    },
    vueI18n: '~/i18n.config.ts', // 添加此行以明确指定配置文件
  },
  icon: {
    serverBundle: {
      collections: [
        'mdi',
        'devicon',
        'twemoji',
        'material-symbols',
        'tabler',
        'hugeicons',
        'simple-icons',
        'logos',
        'carbon',
        'oui',
        'uil',
        'fa-solid',
      ],
    },
  },
  devServer: {
    port: 3006,
  },

  css: ['./style/reset.css', './style/global.css', './style/elementplus.override.scss'],

  compatibilityDate: '2025-03-07',
  nitro: {
    compressPublicAssets: true,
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

    // 性能优化配置
    build: {
      // 生产环境启用代码压缩
      minify: process.env.NODE_ENV === 'production' ? 'terser' : false,
      terserOptions: {
        compress: {
          drop_debugger: true,
          drop_console: false, // 保留 console.error 等重要日志
          pure_funcs: ['console.log', 'console.info'],
        },
      },
    },

    // 优化依赖预构建
    optimizeDeps: {
      include: ['element-plus', 'dayjs'],
    },
  },
});
