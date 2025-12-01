<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('web');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-网站解决方案`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}网站解决方案（建站方案/网站部署/网站托管）提供从域名与备案、云服务器选型、环境搭建到上线运维的一站式支持，适用于企业官网、电商、博客与门户网站，快速、安全、稳定地完成网站上云。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}网站解决方案, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}建站方案, 网站上云部署, 网站托管服务, 企业官网解决方案, 电商网站部署`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
