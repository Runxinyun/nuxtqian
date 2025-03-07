<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <Banner />
    <!-- 内容 -->
    <MyContent />
    <!-- footer -->
    <Footer />
  </div>
</template>
<!-- https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg -->
<script lang="ts" setup>
import Banner from './template1-module/banner.vue';
import MyContent from './template1-module/content.vue';

useHead({
  title: useSysBaseConfig('RUNXIN_SYS_NAME'),
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});
</script>

<style lang="scss" scoped></style>
