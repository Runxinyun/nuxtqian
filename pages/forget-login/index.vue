<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('forget-login');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-忘记密码`,
  meta: [
    {
      name: 'description',
      content: `找回${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}登录密码，支持通过邮箱或手机号验证快速重置控制台账号密码，安全管理您的云服务器、云主机与账户信息。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}忘记密码, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}忘记密码, 控制台密码重置, 云服务器账号找回, 云主机密码重置`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
