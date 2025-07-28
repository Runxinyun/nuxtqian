<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <Banner :key="bannerKey" />
    <!-- <h1 class="text-3xl font-bold text-primary-500">我是新版本88888888</h1> -->
    <!-- 内容 -->
    <MyContent />
    <!-- footer -->
    <Footer />
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import Banner from './template1-module/banner.vue';
import MyContent from './template1-module/content.vue';

// 关键：控制 Banner 的 key
const bannerKey = ref(0);

onMounted(() => {
  setTimeout(() => {
    bannerKey.value += 1; // 修改 key，强制重新渲染 Banner
  }, 200); // 2 秒后
});
</script>
