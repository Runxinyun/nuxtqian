<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console/cloud-console',
});
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cloudConsole');
</script>

<style lang="scss" scoped></style>
