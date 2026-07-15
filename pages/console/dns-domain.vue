<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console',
  active: '/console/dns-domain',
});

useHead({
  title: '控制台-权威域名解析',
  meta: [
    { name: 'description', content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION') },
    { name: 'keywords', content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS') },
  ],
});

import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('dnsDomain');
</script>

<style lang="scss" scoped></style>
