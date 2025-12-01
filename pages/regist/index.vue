<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('regist');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-注册账号`,
  meta: [
    {
      name: 'description',
      content: `注册${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}账户，快速开通云服务器与云主机服务，享受上云优惠与统一控制台管理。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}注册, 云服务器注册, 云主机开通, 上云账号注册`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
