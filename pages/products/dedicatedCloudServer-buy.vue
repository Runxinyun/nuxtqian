<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('dedicatedCloudServer-buy');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-裸金属服务器购买`,
  meta: [
    {
      name: 'description',
      content: `在${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}选购裸金属服务器（物理服务器/Bare Metal/专属服务器），支持自定义CPU、内存、硬盘、带宽与地域，实时查看配置价格并一键下单开通，独享硬件资源，满足高性能与高稳定业务上云需求。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}裸金属服务器购买, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}物理服务器下单, Bare Metal Server购买, 专属服务器租用, 裸金属服务器价格, 裸金属配置开通`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
