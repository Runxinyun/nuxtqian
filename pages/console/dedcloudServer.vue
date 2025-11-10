<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console/dedcloudServer',
});
useHead({
  title: `控制台-独立服务器`,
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
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('dedcloudServer');
</script>

<style lang="scss" scoped></style>
