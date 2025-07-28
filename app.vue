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
// const { checkUpdate } = useCheckUpdate();
// onMounted(() => {
//   checkUpdate();
// });
// 设置全局元标签
useHead({
  link: [{ rel: 'icon', type: 'image/x-icon', href: useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL') }],
});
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
