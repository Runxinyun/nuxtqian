<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('ecommerce');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-电商解决方案`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}电商解决方案（电商上云/商城系统部署/电商平台云服务）提供高并发弹性伸缩、稳定数据库与对象存储、全站加速及安全防护能力，支持促销秒杀、订单交易与支付链路稳定运行，适用于 B2C/B2B/跨境电商与新零售业务快速上云。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}电商解决方案, 电商上云, 商城系统部署, 电商平台云服务, 秒杀高并发云架构, 跨境电商云服务器`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
