<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('coupon');

definePageMeta({
  layout: 'console',
  active: '/console/coupon',
});

useHead({
  title: '控制台-我的优惠券',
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
