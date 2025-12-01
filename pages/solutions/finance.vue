<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('finance');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-金融解决方案`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}金融解决方案（金融上云/银行云架构/证券保险云服务）提供高可用计算、专属网络隔离、数据加密与合规审计能力，支持核心交易系统、风控、行情与大数据平台稳定运行，满足低延迟、高安全与监管合规的金融业务上云需求。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}金融解决方案, 金融上云, 银行云架构, 证券云服务, 保险云平台, 金融行业云计算`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
