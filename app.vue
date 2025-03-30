<template>
  <!-- 首页加载全屏动画 -->
  <SplashScreen v-if="isFullLoading" />
  <!-- 在页面导航之间显示一个进度条 -->
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
// 设置全局元标签
useHead({
  link: [{ rel: 'icon', type: 'image/x-icon', href: useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL') }],
});
const nuxtApp = useNuxtApp();
// 是否首次加载
const isFullLoading = ref(true);

nuxtApp.hook('page:start', () => {
  isFullLoading.value = true;
});

nuxtApp.hook('page:finish', () => {
  isFullLoading.value = false;
});
</script>
