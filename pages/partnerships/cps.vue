<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cps');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-CPS推广`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}CPS推广（推广返佣/联盟营销/代理合作）为合作伙伴提供专属推广链接与透明的返佣结算机制，推广云服务器、裸金属服务器等云产品即可获得佣金奖励，支持数据实时统计与收益提现，轻松开启云产品分销合作。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}CPS推广, 推广返佣, 云产品联盟营销, 代理合作推广, 推广链接赚佣金, 云服务器分销`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
