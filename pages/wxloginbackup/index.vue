<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('wxloginbackup');
definePageMeta({
  middleware: 'wx-client',
});
</script>

<style lang="scss" scoped></style>
