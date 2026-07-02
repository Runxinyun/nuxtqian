<template>
  <!-- 首页加载全屏动画 -->
  <div
    v-if="shouldShowSplash"
    style="position: fixed; inset: 0; z-index: 999999999; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; background: #ffffff;"
  >
    <svg width="54" height="54" viewBox="0 0 54 54" aria-label="页面加载中" role="img">
      <g fill="none" stroke="#0b5cff" stroke-width="4">
        <circle cx="27" cy="27" r="20" stroke-opacity="0.18" />
        <g>
          <path d="M47 27a20 20 0 0 0-20-20" stroke-linecap="round" />
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 27 27"
            to="360 27 27"
            dur="0.9s"
            repeatCount="indefinite"
          />
        </g>
      </g>
    </svg>
    <span style="font-size: 13px; color: #64748b;">页面加载中...</span>
  </div>
  <!-- 在页面导航之间显示一个进度条 -->
  <NuxtLoadingIndicator />
  <el-config-provider :locale="locale === 'en' ? en : locale === 'zh-TW' ? tw : cn">
    <BackendUnavailableState v-if="backendUnavailable" :message="backendUnavailableMessage" />
    <NuxtLayout v-else-if="!backendChecking">
      <div class="app-page-shell">
        <NuxtPage />
      </div>
      <!-- 右下角固钉 -->
      <div class="hidden md:block">
        <Affix v-if="!route.path.includes('console') && !route.path.includes('/auth')" />
      </div>
      <CaptchaButton />
    </NuxtLayout>
  </el-config-provider>
</template>

<script lang="ts" setup>
import cn from 'element-plus/es/locale/lang/zh-cn.mjs';
import en from 'element-plus/es/locale/lang/en.mjs';
import tw from 'element-plus/es/locale/lang/zh-tw.mjs';
import { useRouter, useRoute } from 'vue-router';
import Affix from '@/components/Affix.vue';
import BackendUnavailableState from '@/components/BackendUnavailableState.vue';

const router = useRouter();
const route = useRoute();
const backendUnavailable = useState<boolean>('backendUnavailable', () => false);
const backendUnavailableMessage = useState<string>('backendUnavailableMessage', () => '');
const backendChecking = useState<boolean>('backendChecking', () => true);
const isHomePath = (path: string) => path === '/' || /^\/(en|zh-TW)\/?$/.test(path);
const homePageLoading = useState<boolean>('homePageLoading', () => isHomePath(route.path));

type ApiResponse<T = any> = {
  code?: number;
  data?: T;
  msg?: string;
};

// ======= 这里开始是 SEO / 结构化数据配置 =======
// app.vue

// 站点基础信息（建议根据自己修改）
// 【核心修复】完美的域名获取逻辑
// =======================================================
// 在 setup 阶段一次性计算，避免在 useHead 动态解析时再次调用 Nuxt composable
const siteUrl = (() => {
  if (import.meta.server) {
    const requestURL = useRequestURL();
    if (requestURL?.origin && requestURL.host) {
      return requestURL.origin;
    }
    const headers = useRequestHeaders(['host', 'x-forwarded-host', 'x-forwarded-proto']);
    const host = headers['x-forwarded-host'] || headers.host || 'runxinyun.com';
    const proto = headers['x-forwarded-proto'] ? String(headers['x-forwarded-proto']).split(',')[0].trim() : 'http';
    return `${proto}://${host}`;
  }
  return window.location.origin;
})();
const sysBaseConfig = useState<any[]>('sysBaseConfig');
const getSysBaseConfigValue = (key: string): string | undefined =>
  sysBaseConfig.value?.find((item) => item.configKey === key)?.configValue;

const siteName = computed(() => getSysBaseConfigValue('RUNXIN_SYS_NAME')); // 站点/产品名
const siteDescription = computed(() => getSysBaseConfigValue('RUNXIN_SYS_DEFAULT_DESCRRIPTION')); // 简短介绍
const siteLogo = computed(() => getSysBaseConfigValue('RUNXIN_WEBSITE_ICON_URL')); // 建议是一张 512x512 或类似的 PNG
const qqNumber = computed(() => getSysBaseConfigValue('RUNXIN_QQ_NUMBER')); // QQ 号码(逗号分隔)
const siteKeywords = computed(() => getSysBaseConfigValue('RUNXIN_SYS_KEYWORDS'));
const statisticsCode = computed(() => getSysBaseConfigValue('RUNXIN_STATISTICS_CODE'));
const homeTitle = computed(() =>
  isHomePath(route.path)
    ? getSysBaseConfigValue('RUNXIN_SYS_TITLE') || getSysBaseConfigValue('RUNXIN_SYS_NAME') || 'Reckonkvm'
    : undefined,
);
// favicon 改为响应式：系统配置异步到达后自动覆盖默认图标
const faviconLink = computed(() => {
  const faviconUrl =
    getSysBaseConfigValue('RUNXIN_WEBSITE_ICON_URL') ?? getSysBaseConfigValue('RUNXIN_FAVICON_URL');
  return faviconUrl
    ? [{ rel: 'icon', type: 'image/png', href: faviconUrl }]
    : [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      ];
});

type HeadScriptEntry = Record<string, any>;

const decodeHtmlEntities = (value: string) =>
  value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const parseScriptAttrs = (attrsText: string) => {
  const attrs: HeadScriptEntry = {};
  const attrRegex = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let match: RegExpExecArray | null;

  while ((match = attrRegex.exec(attrsText)) !== null) {
    const name = match[1];
    if (!name || name.toLowerCase() === 'script') continue;
    attrs[name] = match[2] ?? match[3] ?? match[4] ?? true;
  }

  return attrs;
};

const parseStatisticsScripts = (code?: string): HeadScriptEntry[] => {
  const rawCode = decodeHtmlEntities(String(code || '').trim());
  if (!rawCode) return [];

  const scripts: HeadScriptEntry[] = [];
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(rawCode)) !== null) {
    const attrs = parseScriptAttrs(match[1] || '');
    const children = (match[2] || '').trim();

    scripts.push({
      key: `statistics-code-${scripts.length}`,
      tagPosition: 'head',
      ...attrs,
      ...(children ? { children } : {}),
    });
  }

  if (scripts.length > 0) return scripts;

  return [
    {
      key: 'statistics-code-inline',
      tagPosition: 'head',
      children: rawCode,
    },
  ];
};

const statisticsScripts = computed(() => parseStatisticsScripts(statisticsCode.value));

useHead(() => ({
  // ① 页面标题模板 —— 影响搜索结果“蓝色标题”怎么显示
  //    跟按钮没关系，只是把所有页面标题都统一成「具体页面 - 站点名」这种形式。
  title: homeTitle.value,

  meta: [
    // ② 全局描述 —— 搜索结果标题下面那一小段灰色文字
    {
      name: 'description',
      content: siteDescription.value,
    },
    {
      name: 'msvalidate.01',
      content: '5E34B055FBE236F1FE44E013649EDC0C',
    },
    // ③ 关键词 —— 很多搜索引擎已经基本忽略，但放着无妨
    {
      name: 'keywords',
      content: siteKeywords.value,
    },

    // ④ Open Graph —— 用于微信/QQ/钉钉/朋友圈等分享时的标题、描述、缩略图
    //    这些不会变成搜索结果里的按钮，只影响“别人复制链接发给你时，看到的那张卡片”。
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: siteName.value },
    { property: 'og:title', content: siteName.value },
    { property: 'og:description', content: siteDescription.value },
    { property: 'og:url', content: siteUrl },
    { property: 'og:image', content: siteLogo.value },
  ],

  link: faviconLink.value,
  script: [
    // ② Organization —— 组织信息(用于 SEO 优化)
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteName.value,
        url: siteUrl,
        logo: siteLogo.value, // 公司 Logo
        // 动态构建社交链接: 如果有配置 QQ 号码,则生成 QQ 群链接
        sameAs: qqNumber.value
          ? qqNumber.value.split(',').map((qq: string) => `https://qm.qq.com/cgi-bin/qm/qr?k=${qq.trim()}`)
          : [],
      }),
    },

    // ③ SoftwareApplication —— 强调免费 + 功能
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: `${siteName.value || ''} 云服务器管理面板`,
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
        description: siteDescription.value,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'CNY',
        },
        featureList: ['基于 Nuxt.js 构建', 'GPU 云服务器支持', '一键部署', '多语言界面'],
        screenshot: [siteLogo.value], // 用你的 logo 作为截图
      }),
    },

    // ④ BreadcrumbList —— 提升 sitelinks 概率
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: '云服务器', item: `${siteUrl}/products/cloud-server` },
          {
            '@type': 'ListItem',
            position: 3,
            name: '裸金属服务器',
            item: `${siteUrl}/products/dedicatedCloudServer`,
          },
          { '@type': 'ListItem', position: 4, name: '公司简介', item: `${siteUrl}/about/intro` },
          { '@type': 'ListItem', position: 5, name: '联系我们', item: `${siteUrl}/about/contact` },
        ],
      }),
    },
    ...statisticsScripts.value,
  ],
}));

// ======= 你原来已有的逻辑保持不变 =======
const nuxtApp = useNuxtApp();
// 首屏和客户端路由切换都显示加载动画，避免接口/图片未完成时直接露出空白区域。
const isFullLoading = ref(true);
const shouldShowSplash = computed(
  () => (backendChecking.value || isFullLoading.value || homePageLoading.value) && !backendUnavailable.value,
);
const { locale } = useI18n();

let loadingTimer: ReturnType<typeof setTimeout> | null = null;
let loadingFallbackTimer: ReturnType<typeof setTimeout> | null = null;

const clearLoadingTimers = () => {
  if (loadingTimer) {
    clearTimeout(loadingTimer);
    loadingTimer = null;
  }
  if (loadingFallbackTimer) {
    clearTimeout(loadingFallbackTimer);
    loadingFallbackTimer = null;
  }
};

const markBackendAvailable = () => {
  backendUnavailable.value = false;
  backendUnavailableMessage.value = '';
  backendChecking.value = false;
};

const markBackendUnavailable = () => {
  backendUnavailable.value = true;
  backendUnavailableMessage.value = '当前无法连接后端服务，请检查接口服务是否正常后再刷新页面。';
  backendChecking.value = false;
};

const checkBackendAvailability = async () => {
  if (import.meta.server) return;

  backendChecking.value = true;

  if (sysBaseConfig.value?.length > 0) {
    markBackendAvailable();
    return;
  }

  try {
    const { data, error } = await useApiFetch<ApiResponse<any[]>>('/tools/config/sysBaseList', {
      method: 'GET',
      key: 'sysBaseList',
      timeout: 10000,
      retry: 0,
      silentErrorMessage: true,
    });

    if (!error && data?.code === 200) {
      sysBaseConfig.value = data.data ?? [];
      markBackendAvailable();
      return;
    }

    markBackendUnavailable();
  } catch (error) {
    console.error('❌ [App] 后端可用性检查失败:', error);
    markBackendUnavailable();
  }
};

// SSR 不注册定时器，避免 Node 进程堆积 setTimeout 导致内存与事件循环阻塞
if (import.meta.server) {
  backendChecking.value = false;
  isFullLoading.value = false;
} else {
  nuxtApp.hook('page:start', () => {
    clearLoadingTimers();
    isFullLoading.value = true;
    loadingFallbackTimer = setTimeout(() => {
      isFullLoading.value = false;
    }, 8000);
  });

  nuxtApp.hook('page:finish', () => {
    if (loadingFallbackTimer) {
      clearTimeout(loadingFallbackTimer);
      loadingFallbackTimer = null;
    }
    loadingTimer = setTimeout(() => {
      isFullLoading.value = false;
    }, 300);
  });

  nuxtApp.hook('app:mounted', () => {
    clearLoadingTimers();
    loadingTimer = setTimeout(() => {
      isFullLoading.value = false;
    }, 600);
    void checkBackendAvailability();
  });

  onUnmounted(() => {
    clearLoadingTimers();
  });
}

watch(
  () => route.path,
  (path) => {
    homePageLoading.value = isHomePath(path);
  },
  { immediate: true },
);
</script>

<style scoped>
:global(.app-page-shell) {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

:global(.app-page-shell > .body) {
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
}
</style>

