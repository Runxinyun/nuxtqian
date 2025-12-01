<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('gaming');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-游戏云解决方案`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}游戏云解决方案（游戏上云/游戏服务器部署/手游云服务）提供低延迟、高并发与弹性伸缩的计算资源，支持分区开服、全球加速、安全防护与稳定运维，适用于端游、手游、H5 与联机游戏，帮助游戏业务快速上线与平滑扩容。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}游戏云解决方案, 游戏上云, 游戏服务器部署, 手游云服务, 高并发游戏云, 低延迟游戏服务器`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
