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
        <Affix v-if="!route.path.includes('console') || !route.path.includes('/auth')" />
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
// import { useCheckUpdate } from '@/composables/common/checkUpdate';

const router = useRouter();
const route = useRoute();

// 设置全局元标签
// useHead({
//   link: [{ rel: 'icon', type: 'image/x-icon', href: useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL') }],
// });
// useHead({
//   title: useSysBaseConfig('RUNXIN_SYS_NAME'),
//   meta: [
//     {
//       name: 'description',
//       content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
//     },
//     {
//       name: 'keywords',
//       content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
//     },
//   ],
//   link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
// });
// ======= 这里开始是 SEO / 结构化数据配置 =======
// app.vue

// 站点基础信息（建议根据自己修改）
const siteUrl = `https://${useRequestHeaders(['host']).host}`; // 线上正式域名
const siteName = useSysBaseConfig('RUNXIN_SYS_NAME'); // 站点/产品名
const siteDescription = useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'); // 简短介绍
const siteLogo = useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL'); // 建议是一张 512x512 或类似的 PNG
console.log(siteUrl, 'siteUrlsiteUrlsiteUrlsiteUrl');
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
    { property: 'og:url', content: siteUrl },
    { property: 'og:image', content: siteLogo },
  ],

  link: [
    // ⑥ favicon 图标 —— 搜索结果左边的小圆图标 + 浏览器标签页的小图标
    //    不是按钮，就是“头像”。
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: siteLogo,
    },
    // ✅ canonical：避免多语言/参数页分权重
    { rel: 'canonical', href: siteUrl + route.path },
  ],
  // ✅ hreflang（多语言 SEO 必须）
  htmlAttrs: { lang: 'zh-CN' },
  script: [
    // ⑦ WebSite 结构化数据
    //    👉 这是**和“按钮”关系最大的部分之一**：
    //       - 让搜索引擎知道：这是一个完整的网站
    //       - potentialAction 告诉它：我有站内搜索
    //    可能带来的效果：
    //       A. 主结果下面出现「站内搜索框」
    //       B. 有助于生成“站点链接”（sitelinks）——主结果下面那一排文本链接按钮
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: siteUrl,
        // 👉 这里定义“站内搜索按钮/搜索框”的行为
        potentialAction: {
          '@type': 'SearchAction',
          // 搜索框提交后访问的地址：你定义了 search?q=xxx
          target: `${siteUrl}/products/cloud-server`,
          'query-input': 'required name=search_term_string',
        },
      }),
    },

    // ⑧ Organization 结构化数据
    //    👉 主要作用：告诉搜索引擎“这个站点属于哪个品牌/公司”
    //    可能带来的效果：
    //       - Google/Bing 在右侧或上方展示一个“品牌卡片”（带 LOGO 的那种）
    //       - 卡片里一般只有一个“访问官网”的主链接，不是多按钮导航。
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'ReckonKVM', // 公司/组织名称
        url: siteUrl,
        logo: siteLogo,
        // 这里是社交账号/仓库等，用来证明“这个品牌是同一个”
        sameAs: [
          'https://github.com/qingyede',
          // 其它的可以继续加：微博、B 站、推特……
        ],
      }),
    },

    // ⑨ SoftwareApplication 结构化数据
    //    👉 把你的站点当成一个“软件/应用”来描述
    //    可能带来的效果：
    //       - 搜索结果里出现“应用卡片式”的展示（名称、简介、价格）
    //       - 如果以后加上 downloadUrl / installUrl 之类，有机会出现“访问/下载/安装”等动作
    //    注意：你现在只写了基本信息 + 价格，没有指定下载链接，
    //         所以暂时不会出现明显的“下载”按钮，只是帮助搜索引擎理解你是个软件产品。
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'ReckonKVM Cloud Console Template',
        operatingSystem: 'Web', // Web 应用；有客户端可以写 'Windows, Linux, macOS'
        applicationCategory: 'BusinessApplication',
        description: siteDescription,
        offers: {
          '@type': 'Offer',
          price: '0', // 免费就写 0
          priceCurrency: 'CNY',
        },
        // 👉 如果以后你想更偏“下载按钮”，可以加：
        downloadUrl: 'https://template.reckonkvm.com/download',
      }),
    },
  ],
});

// ======= 你原来已有的逻辑保持不变 =======
const nuxtApp = useNuxtApp();
// 是否首次加载
const isFullLoading = ref(true);
const { locale } = useI18n();
nuxtApp.hook('page:start', () => {
  isFullLoading.value = true;
});

nuxtApp.hook('page:finish', () => {
  isFullLoading.value = false;
});
</script>
