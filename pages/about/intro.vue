<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('intro');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-公司简介`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}公司简介（关于我们/品牌介绍/企业信息）介绍平台的发展历程、技术实力与服务理念，致力于为企业与开发者提供稳定可靠的云服务器、裸金属服务器及行业解决方案，助力业务高效、安全上云。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}公司简介, 关于我们, 品牌介绍, 企业信息, 云服务提供商, 云服务器平台`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
