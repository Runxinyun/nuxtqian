<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
import { appStore } from '@/store/index';
const app = appStore();
const { component } = useDynamicPageComponent('index');
console.log(useSysBaseConfig('RUNXIN_SYS_TITLE'), 'PPPPPPP');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_TITLE')}`,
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
