<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('support');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-服务保障`,
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});
</script>

<style lang="scss" scoped></style>
