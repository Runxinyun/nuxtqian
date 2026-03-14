<template>
  <!-- 首页加载全屏动画 -->
  <SplashScreen v-if="isFullLoading" />
  <!-- 在页面导航之间显示一个进度条 -->
  <NuxtLoadingIndicator />
  <el-config-provider :locale="locale === 'en' ? en : locale === 'zh-TW' ? tw : cn">
    <NuxtLayout>
      <NuxtPage />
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

const router = useRouter();
const route = useRoute();

// ======= 这里开始是 SEO / 结构化数据配置 =======
// app.vue

// 站点基础信息（建议根据自己修改）
// 【核心修复】完美的域名获取逻辑
// =======================================================
const siteUrl = computed(() => {
  // 1. 如果是在服务端 (SSR)
  if (import.meta.server) {
    // 尝试获取 host，如果获取不到（比如本地开发），给个默认值防止 undefined
    const headers = useRequestHeaders(['host']);
    return headers?.host ? `https://${headers.host}` : 'https://runxinyun.com';
  } else {
    // 2. 如果是在客户端 (Browser)
    // 直接用浏览器自带的 API，绝对不会错
    return window.location.origin;
  }
});
const siteName = useSysBaseConfig('RUNXIN_SYS_NAME'); // 站点/产品名
const siteDescription = useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'); // 简短介绍
const siteLogo = useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL'); // 建议是一张 512x512 或类似的 PNG
const qqNumber = useSysBaseConfig('RUNXIN_QQ_NUMBER'); // QQ 号码(逗号分隔)
// 首页 favicon：从「打开页面时请求的系统基本信息接口」的配置键获取（仅用一次，避免 SSR 下 useHead 接收 ref 导致 500）
const faviconUrl = useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL') ?? useSysBaseConfig('RUNXIN_FAVICON_URL');
const faviconLink = faviconUrl
  ? [{ rel: 'icon', type: 'image/png', href: faviconUrl }]
  : [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
    ];
useHead({
  // ① 页面标题模板 —— 影响搜索结果“蓝色标题”怎么显示
  //    跟按钮没关系，只是把所有页面标题都统一成「具体页面 - 站点名」这种形式。

  meta: [
    // ② 全局描述 —— 搜索结果标题下面那一小段灰色文字
    {
      name: 'description',
      content: siteDescription,
    },
    {
      name: 'msvalidate.01',
      content: '5E34B055FBE236F1FE44E013649EDC0C',
    },
    // ③ 关键词 —— 很多搜索引擎已经基本忽略，但放着无妨
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },

    // ④ Open Graph —— 用于微信/QQ/钉钉/朋友圈等分享时的标题、描述、缩略图
    //    这些不会变成搜索结果里的按钮，只影响“别人复制链接发给你时，看到的那张卡片”。
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: siteName },
    { property: 'og:title', content: siteName },
    { property: 'og:description', content: siteDescription },
    { property: 'og:url', content: siteUrl.value },
    { property: 'og:image', content: siteLogo },
  ],

  link: faviconLink,
  script: [
    // ② Organization —— 组织信息(用于 SEO 优化)
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteName,
        url: siteUrl.value,
        logo: siteLogo, // 公司 Logo
        // 动态构建社交链接: 如果有配置 QQ 号码,则生成 QQ 群链接
        sameAs: qqNumber
          ? qqNumber.split(',').map((qq: string) => `https://qm.qq.com/cgi-bin/qm/qr?k=${qq.trim()}`)
          : [],
      }),
    },

    // ③ SoftwareApplication —— 强调免费 + 功能
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: siteName + ' 云服务器管理面板',
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
        description: siteDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'CNY',
        },
        featureList: ['基于 Nuxt.js 构建', 'GPU 云服务器支持', '一键部署', '多语言界面'],
        screenshot: [siteLogo], // 用你的 logo 作为截图
      }),
    },

    // ④ BreadcrumbList —— 提升 sitelinks 概率
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: siteUrl.value },
          { '@type': 'ListItem', position: 2, name: '云服务器', item: `${siteUrl.value}/products/cloud-server` },
          {
            '@type': 'ListItem',
            position: 3,
            name: '裸金属服务器',
            item: `${siteUrl.value}/products/dedicatedCloudServer`,
          },
          { '@type': 'ListItem', position: 4, name: '公司简介', item: `${siteUrl.value}/about/intro` },
          { '@type': 'ListItem', position: 5, name: '联系我们', item: `${siteUrl.value}/about/contact` },
        ],
      }),
    },
  ],
});

// ======= 你原来已有的逻辑保持不变 =======
const nuxtApp = useNuxtApp();
// 是否首次加载
const isFullLoading = ref(true);
const { locale } = useI18n();

let loadingTimer: NodeJS.Timeout | null = null;

nuxtApp.hook('page:start', () => {
  // 清除之前的定时器
  if (loadingTimer) {
    clearTimeout(loadingTimer);
    loadingTimer = null;
  }
  isFullLoading.value = true;
});

nuxtApp.hook('page:finish', () => {
  // 确保加载动画至少显示 300ms，避免闪烁
  loadingTimer = setTimeout(() => {
    isFullLoading.value = false;
  }, 300);
});
</script>
