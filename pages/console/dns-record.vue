<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console',
  active: '/console/dns-domain',
});

useHead({
  title: '控制台-DNS解析记录',
  meta: [
    { name: 'description', content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION') },
    { name: 'keywords', content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS') },
  ],
});

import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('dnsRecord');
</script>

<style lang="scss" scoped></style>
