<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console',
  active: '/console/domain',
});
useHead({
  title: `控制台-域名产品`,
  meta: [
    { name: 'description', content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION') },
    { name: 'keywords', content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS') },
  ],
});
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('domainProduct');
</script>

<style lang="scss" scoped></style>
