<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('login');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-登录账号`,
  meta: [
    {
      name: 'description',
      content: `登录${useSysBaseConfig('RUNXIN_SYS_NAME')}控制台，安全管理您的云服务器、云主机与账户信息。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}登录, 云服务器控制台登录, 云主机管理平台`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
