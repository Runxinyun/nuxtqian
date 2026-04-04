<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('refund-record');

definePageMeta({
  layout: 'console',
  active: '/console/refund-record',
});

useHead({
  title: '控制台-退款记录',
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
