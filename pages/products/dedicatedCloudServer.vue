<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('dedicatedCloudServer');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-裸金属服务器`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}裸金属服务器（物理服务器/专属服务器）提供独享硬件资源与接近本地的高性能计算，无虚拟化开销，支持快速交付与弹性扩展，适用于高并发业务、核心数据库、大数据与高IO场景上云部署。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}裸金属服务器, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}物理服务器, 专属服务器租用, Bare Metal Server, 高性能物理云, 裸金属云服务器`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
