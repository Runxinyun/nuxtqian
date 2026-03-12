<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cloud-server-buy-package');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-套餐云主机购买`,
  meta: [
    {
      name: 'description',
      content: `在${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}选购套餐云主机，选择地域与线路后一键选择套餐配置，系统盘/数据盘/带宽/防御为线路默认赠送，快速下单开通。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}套餐云主机, 云服务器套餐购买, 云主机一键购买`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
