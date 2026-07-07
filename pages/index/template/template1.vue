<template>
  <Header />
  <div class="index-body">
    <!-- 轮播区顶到视口顶部，固定头叠在上方，毛玻璃才能模糊到轮播背景 -->
    <div class="banner-wrap -mt-[60px] xl:-mt-[67.8px] block">
      <Banner :key="bannerKey" />
    </div>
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
  // 原逻辑：延迟改 key 会触发 Banner 重新挂载，可能导致刷新后底部错位或重复块，已注释
  // setTimeout(() => { bannerKey.value += 1; }, 200);
});
</script>

<style scoped>
/* 防止负 margin 导致刷新后底部错位或“多出一块” */
.index-body {
  min-height: 100vh;
  height: auto;
  overflow-y: visible;
  overflow-x: hidden;
}
.banner-wrap {
  contain: layout;
}
</style>
