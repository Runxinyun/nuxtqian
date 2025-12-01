<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('contact');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-联系我们`,
  meta: [
    {
      name: 'description',
      content: `联系${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}官方团队，获取云服务器、裸金属服务器及解决方案的售前咨询、价格报价、技术支持与代理合作服务。提供在线工单、邮件与电话等多种联系方式，快速响应您的业务需求。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}联系我们, 售前咨询, 技术支持联系, 云服务器咨询, 裸金属服务器咨询, 代理合作联系`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
