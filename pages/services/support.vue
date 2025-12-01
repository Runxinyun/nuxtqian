<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('support');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-服务保障`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}服务保障（SLA保障/技术支持/售后服务）提供7×24小时工单与在线支持、资源可用性承诺、故障快速响应、数据备份与安全防护等全流程运维保障，确保云服务器、裸金属服务器及各类云服务稳定可靠运行。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}服务保障, SLA可用性保障, 云服务技术支持, 售后运维服务, 故障响应保障, 数据安全与备份`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
