<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('index');

useHead(() => ({
  title: useSysBaseConfig('RUNXIN_SYS_TITLE') || useSysBaseConfig('RUNXIN_SYS_NAME') || 'Reckonkvm',
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION') || '',
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS') || '',
    },
  ],
}));
</script>

<style lang="scss" scoped></style>
