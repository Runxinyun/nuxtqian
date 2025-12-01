<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('mobile');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-移动云解决方案`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}移动云解决方案（移动应用上云/APP云部署/移动端云服务）为 iOS/Android 应用提供高可用计算、弹性伸缩、全球加速与安全防护能力，支持后端快速部署、数据稳定存储与持续运维，助力移动业务高性能、低成本上云。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}移动云解决方案, 移动应用上云, APP云部署, 移动端云服务, iOS/Android后端部署, 移动业务云架构`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
