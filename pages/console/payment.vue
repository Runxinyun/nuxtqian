<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('payment');
definePageMeta({
  layout: 'console', // 使用 console 布局
  // nav-active
  active: '/console/payment',
});
</script>

<style lang="scss" scoped></style>
