<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
import { appStore } from '@/store/index';
const app = appStore();
const { component } = useDynamicPageComponent('index');
</script>

<style lang="scss" scoped></style>
