<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <CloudIntroduce />
    <!-- footer -->
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import CloudIntroduce from './template1-modules/cloud-introduce.vue';
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-云服务器`,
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
