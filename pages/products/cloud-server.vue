<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cloud_server');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-云服务器`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}云服务器（云主机/弹性计算）提供高性能、可弹性扩展的计算资源，支持按需购买与快速部署，适用于网站、应用、数据库与企业业务上云，便捷管理您的云服务器与账户信息。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}云服务器, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}云主机, 弹性云服务器购买, 云服务器租用, ECS实例, 高性能云计算`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
