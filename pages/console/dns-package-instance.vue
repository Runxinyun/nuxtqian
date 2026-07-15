<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console',
  active: '/console/dns-package-instance',
});

useHead({
  title: '控制台-DNS套餐实例',
  meta: [
    { name: 'description', content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION') },
    { name: 'keywords', content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS') },
  ],
});

import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('dnsPackageInstance');
</script>

<style lang="scss" scoped></style>
