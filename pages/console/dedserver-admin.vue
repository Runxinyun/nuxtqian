<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';

import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('dedserver-admin');
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console/dedcloudServer',
});
useHead({
  title: `控制台-独立服务器详情`,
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
