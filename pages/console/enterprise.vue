<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('enterprise');
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console/enterprise',
});
</script>

<style lang="scss" scoped></style>
