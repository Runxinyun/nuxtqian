<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('console');
// 确保布局需要登录
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console',
});
</script>

<style lang="scss" scoped></style>
